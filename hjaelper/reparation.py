"""Sikker eksekvering af whitelisted reparationer med engangs-token, lås, cooldown og efter-tjek."""

from __future__ import annotations

import json
import secrets
import subprocess
import threading
import time
import urllib.error
import urllib.request
from typing import Any

import tjek

FORSLAG_TEKSTER: dict[str, tuple[str, str]] = {
    "zigbee_genstart": (
        "Genstart lysforbindelse",
        "Genstarter forbindelsen til lys og kontakter.",
    ),
    "mqtt_genstart": (
        "Genstart beskedcentral",
        "Genstarter beskedcentralen mellem lys og Home Assistant.",
    ),
    "tunnel_genstart": (
        "Genstart adgang udefra",
        "Genstarter adgangen til huset udefra.",
    ),
    "ha_genstart": (
        "Genstart Home Assistant",
        "Genstarter Home Assistant-systemet.",
    ),
    "ha_taend": (
        "Tænd Home Assistant",
        "Tænder Home Assistant-maskinen igen.",
    ),
}


class ReparationsFejl(Exception):
    """Fejl ved token-validering, cooldown eller kørende reparation."""

    def __init__(self, status_kode: int, besked: str) -> None:
        super().__init__(besked)
        self.status_kode = status_kode
        self.besked = besked


class ReparationsManager:
    """Styrer engangs-godkendelsestokens, lås, cooldown, efter-tjek og besked-webhook."""

    def __init__(self) -> None:
        self._lock = threading.Lock()
        self._exec_lock = threading.Lock()
        self._tokens: dict[str, dict[str, Any]] = {}
        self._brugte_tokens: dict[str, float] = {}
        self._sidste_koersel: dict[str, float] = {}

    def nulstil(self) -> None:
        """Ryd al tilstand (bruges i test)."""
        with self._lock:
            self._tokens.clear()
            self._brugte_tokens.clear()
            self._sidste_koersel.clear()

    def udsted_token(
        self, handling_id: str, problem: str, config: dict[str, Any]
    ) -> str | None:
        """Udsted engangs-token for en tilladt handling (None ved 'ingen')."""
        if handling_id == "ingen" or handling_id not in FORSLAG_TEKSTER:
            return None
        ttl = float((config.get("reparation") or {}).get("token_ttl_sek", 300))
        nu = time.monotonic()
        token = secrets.token_urlsafe(32)
        with self._lock:
            self._ryd_udloebne_laast(nu, ttl)
            self._tokens[token] = {
                "id": handling_id,
                "problem": problem,
                "oprettet": nu,
            }
        return token

    def _ryd_udloebne_laast(self, nu: float, ttl: float) -> None:
        udloebne = [k for k, v in self._tokens.items() if nu - v["oprettet"] > ttl]
        for k in udloebne:
            del self._tokens[k]
        gamle_brugte = [k for k, tid in self._brugte_tokens.items() if nu - tid > 3600]
        for k in gamle_brugte:
            del self._brugte_tokens[k]

    def _byg_kommando(self, handling_id: str, config: dict[str, Any]) -> list[str]:
        if handling_id == "zigbee_genstart":
            container = tjek.valider_navn((config.get("lys_forbindelse") or {}).get("container"))
            return ["docker", "restart", container]
        if handling_id == "mqtt_genstart":
            container = tjek.valider_navn((config.get("beskedcentral") or {}).get("container"))
            return ["docker", "restart", container]
        if handling_id == "tunnel_genstart":
            container = tjek.valider_navn((config.get("adgang_udefra") or {}).get("container"))
            return ["docker", "restart", container]
        if handling_id == "ha_genstart":
            vm_navn = tjek.valider_vm_navn((config.get("home_assistant") or {}).get("vm_navn"))
            return ["virsh", "reboot", vm_navn]
        if handling_id == "ha_taend":
            vm_navn = tjek.valider_vm_navn((config.get("home_assistant") or {}).get("vm_navn"))
            return ["virsh", "start", vm_navn]
        raise ReparationsFejl(400, "Ukendt reparationshandling.")

    @staticmethod
    def _vurder_om_det_hjalp(handling_id: str, efter: dict[str, str]) -> bool:
        if handling_id == "zigbee_genstart":
            return str(efter.get("lys_forbindelse", "")).startswith("kører")
        if handling_id == "mqtt_genstart":
            return efter.get("beskedcentral") == "svarer"
        if handling_id == "tunnel_genstart":
            return str(efter.get("adgang_udefra", "")).startswith("kører")
        if handling_id == "ha_genstart":
            return efter.get("home_assistant") == "svarer"
        if handling_id == "ha_taend":
            return (
                efter.get("home_assistant_maskine") == "tændt"
                and efter.get("home_assistant") == "svarer"
            )
        return False

    def udfoer_med_token(self, token: str, config: dict[str, Any]) -> dict[str, Any]:
        """Valider og forbrug engangs-token, kør whitelisted reparation, efter-tjek og evt. besked."""
        if not isinstance(token, str) or not token.strip():
            raise ReparationsFejl(400, "Manglende godkendelsestoken.")

        rep_cfg = config.get("reparation") or {}
        ttl = float(rep_cfg.get("token_ttl_sek", 300))
        cooldown = float(rep_cfg.get("cooldown_sek", 120))
        vent_sek = float(rep_cfg.get("vent_sek", 15))
        nu = time.monotonic()

        with self._lock:
            self._ryd_udloebne_laast(nu, ttl)
            if token in self._brugte_tokens:
                raise ReparationsFejl(409, "Godkendelsestoken er allerede brugt.")
            info = self._tokens.get(token)
            if info is None:
                raise ReparationsFejl(400, "Godkendelsestoken er ugyldigt eller udløbet.")
            if nu - info["oprettet"] > ttl:
                del self._tokens[token]
                raise ReparationsFejl(400, "Godkendelsestoken er udløbet.")

            handling_id = info["id"]
            problem = info["problem"]
            sidst = self._sidste_koersel.get(handling_id)
            if sidst is not None and (nu - sidst) < cooldown:
                rest = int(cooldown - (nu - sidst)) + 1
                raise ReparationsFejl(
                    429,
                    f"Handlingen har lige været kørt. Vent {rest} sekunder før næste forsøg.",
                )

            if not self._exec_lock.acquire(blocking=False):
                raise ReparationsFejl(409, "En anden reparation er allerede i gang.")

            # Forbrug token atomisk så genbrug aldrig kan ske.
            del self._tokens[token]
            self._brugte_tokens[token] = nu
            self._sidste_koersel[handling_id] = nu

        try:
            cmd_ok = False
            try:
                args = self._byg_kommando(handling_id, config)
                rc, _out, _err = tjek.koer_host_kommando(config, args, timeout=20.0)
                cmd_ok = rc == 0
            except (ValueError, OSError, subprocess.SubprocessError):
                cmd_ok = False

            if vent_sek > 0:
                time.sleep(vent_sek)

            efter_res = tjek.koer_tjek(config)
            efter_tjek = efter_res["tjek"]
            hjalp = cmd_ok and self._vurder_om_det_hjalp(handling_id, efter_tjek)

            titel_handling = FORSLAG_TEKSTER[handling_id][0]
            if hjalp:
                efter_tekst = f"{titel_handling} er gennemført, og tjekket ser godt ud igen."
                besked_sendt = False
            else:
                efter_tekst = (
                    f"{titel_handling} blev kørt, men problemet ser ikke ud til at være løst endnu. "
                    "En person bør hjælpe."
                )
                besked_sendt = send_besked(
                    config=config,
                    titel="Husets nødhjælp: hjælp behøves",
                    besked=efter_tekst,
                    problem=problem,
                    handling=handling_id,
                    hjalp=False,
                )

            return {
                "ok": True,
                "hjalp": hjalp,
                "efter_tekst": efter_tekst,
                "besked_sendt": besked_sendt,
                "tjek_oversigt": tjek.lav_tjek_oversigt(efter_tjek),
            }
        finally:
            self._exec_lock.release()


def send_besked(
    config: dict[str, Any],
    titel: str,
    besked: str,
    problem: str = "",
    handling: str = "",
    hjalp: bool = False,
) -> bool:
    """Send JSON-notifikation til konfigureret webhook."""
    webhook = str((config.get("reparation") or {}).get("besked_webhook") or "").strip()
    if not webhook:
        return False
    payload = {
        "titel": titel,
        "besked": besked,
        "problem": problem,
        "handling": handling,
        "hjalp": bool(hjalp),
    }
    req = urllib.request.Request(
        webhook,
        data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=5.0) as resp:
            return 200 <= resp.status < 300
    except (urllib.error.URLError, urllib.error.HTTPError, OSError, TimeoutError):
        return False
