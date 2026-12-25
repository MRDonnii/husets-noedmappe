"""Skrivebeskyttede, parallelle tjek af husets vigtigste systemer."""

from __future__ import annotations

import concurrent.futures
import json
import re
import secrets
import socket
import struct
import subprocess
import urllib.error
import urllib.request
from typing import Any

_NAVN_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$")
_VM_NAVN_RE = re.compile(r"^[A-Za-z0-9](?:[A-Za-z0-9 _.-]{0,62}[A-Za-z0-9])?$")
_ANSI_RE = re.compile(r"\x1b\[[0-9;]*[A-Za-z]")
_CTRL_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")


def valider_navn(navn: Any) -> str:
    """Valider containernavn fra config så ingen flag-injektion er mulig."""
    if not isinstance(navn, str) or not _NAVN_RE.fullmatch(navn):
        raise ValueError(f"Ugyldigt containernavn: {navn!r}")
    return navn


def valider_vm_navn(navn: Any) -> str:
    """Valider VM-navn fra config (tillader indre mellemrum som 'Home Assistant')."""
    if not isinstance(navn, str) or not _VM_NAVN_RE.fullmatch(navn):
        raise ValueError(f"Ugyldigt VM-navn: {navn!r}")
    return navn


def koer_host_kommando(
    config: dict[str, Any], args: list[str], timeout: float = 5.0
) -> tuple[int, str, str]:
    """Kør en fast host-kommando uden shell=True (eventuelt over host_ssh)."""
    host_ssh = config.get("host_ssh") or []
    if not isinstance(host_ssh, list) or not all(isinstance(x, str) for x in host_ssh):
        raise ValueError("host_ssh skal være en liste af strenge")
    cmd = [*host_ssh, *args]
    proc = subprocess.run(
        cmd,
        capture_output=True,
        text=True,
        timeout=timeout,
        shell=False,
        check=False,
    )
    return proc.returncode, proc.stdout.strip(), proc.stderr.strip()


def _tcp_forbindelse(host: str, port: int, timeout: float = 2.0) -> bool:
    """Forsøg ren TCP-connect uden DNS når host er en IP."""
    try:
        with socket.create_connection((host, int(port)), timeout=timeout):
            return True
    except OSError:
        return False


def _tjek_router(config: dict[str, Any]) -> str:
    router = config.get("router") or {}
    host = router.get("host")
    if not host:
        return "ukendt"
    porte = router.get("porte") or ([router["port"]] if router.get("port") else [443, 80])
    for port in porte:
        if _tcp_forbindelse(str(host), int(port), timeout=2.0):
            return "svarer"
    return "svarer ikke"


def _tjek_internet_direkte(config: dict[str, Any]) -> str:
    maal = config.get("internet_direkte_maal") or [["1.1.1.1", 443], ["9.9.9.9", 443]]
    for entry in maal:
        host, port = entry[0], int(entry[1])
        if _tcp_forbindelse(str(host), port, timeout=2.0):
            return "svarer"
    return "svarer ikke"


def _byg_dns_a_forespørgsel(domaene: str, txid: int) -> bytes:
    header = struct.pack("!HHHHHH", txid, 0x0100, 1, 0, 0, 0)
    labels = bytearray()
    for del_navn in domaene.strip(".").split("."):
        encoded = del_navn.encode("ascii")
        if not encoded or len(encoded) > 63:
            raise ValueError("Ugyldigt DNS-domæne")
        labels.append(len(encoded))
        labels.extend(encoded)
    labels.append(0)
    return header + bytes(labels) + struct.pack("!HH", 1, 1)


def _parse_dns_a_svar(data: bytes, forventet_txid: int) -> bool:
    if len(data) < 12:
        return False
    txid, flags, _qd, ancount, _ns, _ar = struct.unpack("!HHHHHH", data[:12])
    if txid != forventet_txid:
        return False
    er_svar = bool(flags & 0x8000)
    rcode = flags & 0x0F
    return er_svar and rcode == 0 and ancount >= 1


def _parse_dns_maal(entry: Any) -> tuple[str, int]:
    if isinstance(entry, dict):
        return str(entry["host"]), int(entry.get("port", 53))
    tekst = str(entry)
    if ":" in tekst and tekst.count(":") == 1:
        host, port_str = tekst.split(":", 1)
        return host, int(port_str)
    return tekst, 53


def _tjek_husets_navneopslag(config: dict[str, Any]) -> str:
    servere = config.get("dns_servere") or []
    if not servere:
        return "ukendt"
    domaene = str(config.get("dns_test_domaene") or "example.com")
    for entry in servere:
        host, port = _parse_dns_maal(entry)
        txid = secrets.randbits(16)
        try:
            pakke = _byg_dns_a_forespørgsel(domaene, txid)
            af = socket.AF_INET6 if ":" in host else socket.AF_INET
            with socket.socket(af, socket.SOCK_DGRAM) as sock:
                sock.settimeout(2.0)
                sock.sendto(pakke, (host, port))
                svar, _ = sock.recvfrom(512)
                if _parse_dns_a_svar(svar, txid):
                    return "svarer"
        except (OSError, ValueError):
            continue
    return "svarer ikke"


def _tjek_home_assistant(config: dict[str, Any]) -> str:
    ha = config.get("home_assistant") or {}
    url = str(ha.get("url") or "").rstrip("/")
    if not url:
        return "ukendt"
    req = urllib.request.Request(f"{url}/api/", method="GET")
    try:
        with urllib.request.urlopen(req, timeout=3.0) as resp:
            return "svarer" if resp.status in (200, 401) else "svarer ikke"
    except urllib.error.HTTPError as err:
        return "svarer" if err.code in (200, 401) else "svarer ikke"
    except (urllib.error.URLError, OSError, TimeoutError):
        return "svarer ikke"


def _tjek_home_assistant_maskine(config: dict[str, Any]) -> str:
    ha = config.get("home_assistant") or {}
    vm_navn = ha.get("vm_navn")
    if not vm_navn:
        return "ukendt"
    try:
        navn = valider_vm_navn(vm_navn)
        rc, out, _ = koer_host_kommando(config, ["virsh", "domstate", navn], timeout=5.0)
    except (ValueError, OSError, subprocess.SubprocessError):
        return "ukendt"
    if rc != 0:
        return "ukendt"
    tilstand = out.strip().lower()
    if tilstand == "running":
        return "tændt"
    if tilstand in ("shut off", "paused", "crashed"):
        return "slukket"
    return "ukendt"


def _docker_status(config: dict[str, Any], container: str) -> str:
    try:
        navn = valider_navn(container)
        rc, out, _ = koer_host_kommando(
            config,
            ["docker", "inspect", "-f", "{{.State.Status}}", navn],
            timeout=5.0,
        )
    except (ValueError, OSError, subprocess.SubprocessError):
        return "ukendt"
    if rc != 0 or not out:
        return "findes ikke"
    return out.splitlines()[0].strip().lower()


def _sanitiser_log(tekst: str, max_linjer: int = 8) -> list[str]:
    linjer: list[str] = []
    for raa in tekst.splitlines()[-max_linjer:]:
        renset = _ANSI_RE.sub("", raa)
        renset = _CTRL_RE.sub(" ", renset).strip()
        renset = renset.replace("<", "‹").replace(">", "›")
        if renset:
            linjer.append(renset[:140])
    return linjer


def _tjek_beskedcentral(config: dict[str, Any]) -> str:
    cfg = config.get("beskedcentral") or {}
    host = cfg.get("host")
    port = int(cfg.get("port", 1883))
    tcp_ok = bool(host) and _tcp_forbindelse(str(host), port, timeout=2.0)
    if not tcp_ok:
        return "svarer ikke"
    container = cfg.get("container")
    if container:
        status = _docker_status(config, str(container))
        if status not in ("running", "ukendt"):
            return "svarer ikke"
    return "svarer"


def _tjek_lys_forbindelse(config: dict[str, Any]) -> tuple[str, list[str]]:
    cfg = config.get("lys_forbindelse") or {}
    container = cfg.get("container")
    if not container:
        return "ukendt", []
    status = _docker_status(config, str(container))
    if status in ("findes ikke", "ukendt"):
        return status, []
    log_linjer_antal = max(1, min(int(cfg.get("log_linjer", 8)), 8))
    log_linjer: list[str] = []
    try:
        navn = valider_navn(container)
        rc, out, err = koer_host_kommando(
            config,
            ["docker", "logs", "--tail", str(log_linjer_antal), navn],
            timeout=5.0,
        )
        if rc == 0:
            kombineret = "\n".join(x for x in (out, err) if x)
            log_linjer = _sanitiser_log(kombineret, max_linjer=log_linjer_antal)
    except (ValueError, OSError, subprocess.SubprocessError):
        pass
    if status == "running":
        return "kører", log_linjer
    return f"stoppet ({status})", log_linjer


def _tjek_adgang_udefra(config: dict[str, Any]) -> str | None:
    cfg = config.get("adgang_udefra") or {}
    container = cfg.get("container")
    if not container:
        return None
    status = _docker_status(config, str(container))
    if status == "running":
        return "kører"
    if status in ("findes ikke", "ukendt"):
        return status
    return f"stoppet ({status})"


def _tjek_varme(config: dict[str, Any]) -> str | None:
    cfg = config.get("varme") or {}
    url = str(cfg.get("url") or "").strip()
    if not url:
        return None
    headers = cfg.get("headers") if isinstance(cfg.get("headers"), dict) else {}
    req = urllib.request.Request(url, headers={str(k): str(v) for k, v in headers.items()})
    try:
        with urllib.request.urlopen(req, timeout=3.0) as resp:
            raa = resp.read(1024).decode("utf-8", errors="replace").strip()
            try:
                data = json.loads(raa)
                if isinstance(data, dict):
                    for key in ("status", "tekst", "state", "besked"):
                        if key in data and data[key]:
                            return str(data[key])[:120]
                return raa[:120] or "svarer"
            except ValueError:
                return raa[:120] or "svarer"
    except (urllib.error.URLError, OSError, TimeoutError):
        return "svarer ikke"


def koer_tjek(config: dict[str, Any]) -> dict[str, Any]:
    """Kør alle konfigurerede tjek parallelt og returner {'tjek': ..., 'log': ...}."""
    with concurrent.futures.ThreadPoolExecutor(max_workers=9) as pool:
        f_router = pool.submit(_tjek_router, config)
        f_inet = pool.submit(_tjek_internet_direkte, config)
        f_dns = pool.submit(_tjek_husets_navneopslag, config)
        f_ha = pool.submit(_tjek_home_assistant, config)
        f_ha_vm = pool.submit(_tjek_home_assistant_maskine, config)
        f_mqtt = pool.submit(_tjek_beskedcentral, config)
        f_lys = pool.submit(_tjek_lys_forbindelse, config)
        f_tunnel = pool.submit(_tjek_adgang_udefra, config)
        f_varme = pool.submit(_tjek_varme, config)

        lys_status, lys_log = f_lys.result()
        tjek: dict[str, str] = {
            "router": f_router.result(),
            "internet_direkte": f_inet.result(),
            "husets_navneopslag": f_dns.result(),
            "home_assistant": f_ha.result(),
            "home_assistant_maskine": f_ha_vm.result(),
            "beskedcentral": f_mqtt.result(),
            "lys_forbindelse": lys_status,
        }
        tunnel_status = f_tunnel.result()
        if tunnel_status is not None:
            tjek["adgang_udefra"] = tunnel_status
        varme_status = f_varme.result()
        if varme_status is not None:
            tjek["varme"] = varme_status

    return {"tjek": tjek, "log": lys_log}


_TJEK_NAVNE: dict[str, str] = {
    "router": "Router",
    "internet_direkte": "Internet direkte",
    "husets_navneopslag": "Husets navneopslag",
    "home_assistant": "Home Assistant",
    "home_assistant_maskine": "Home Assistant-maskine",
    "beskedcentral": "Beskedcentral",
    "lys_forbindelse": "Lysforbindelse",
    "adgang_udefra": "Adgang udefra",
    "varme": "Varme",
}


def er_tjek_ok(noegle: str, status: str) -> bool:
    """Afgør om et enkelt tjek er i orden."""
    lav = str(status).lower()
    if noegle in ("router", "internet_direkte", "husets_navneopslag", "home_assistant", "beskedcentral"):
        return lav == "svarer"
    if noegle == "home_assistant_maskine":
        return lav == "tændt"
    if noegle in ("lys_forbindelse", "adgang_udefra"):
        return lav.startswith("kører")
    if noegle == "varme":
        return not any(w in lav for w in ("svarer ikke", "fejl", "stoppet", "ukendt", "kold"))
    return lav in ("svarer", "tændt", "kører", "ok")


def lav_tjek_oversigt(tjek: dict[str, str]) -> list[dict[str, Any]]:
    """Byg en ensartet oversigt til frontend af alle målte tjek."""
    oversigt: list[dict[str, Any]] = []
    for noegle, status in tjek.items():
        oversigt.append(
            {
                "navn": _TJEK_NAVNE.get(noegle, noegle),
                "status": status,
                "ok": er_tjek_ok(noegle, status),
            }
        )
    return oversigt
