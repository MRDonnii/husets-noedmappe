"""HTTP API-server til Husets nødhjælp (kun Python 3 standardbibliotek)."""

from __future__ import annotations

import argparse
import hmac
import json
import os
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from typing import Any

import ai
import reparation
import tjek

MAX_BODY_BYTES = 32 * 1024


def indlaes_config(sti: str) -> dict[str, Any]:
    """Indlæs ekstern config.json."""
    with open(sti, "r", encoding="utf-8") as fh:
        data = json.load(fh)
    if not isinstance(data, dict):
        raise ValueError("config.json skal være et JSON-objekt")
    return data


def _tjek_ollama_sundhed(config: dict[str, Any]) -> bool:
    url = str((config.get("ollama") or {}).get("url") or "").rstrip("/")
    if not url:
        return False
    req = urllib.request.Request(f"{url}/api/tags", method="GET")
    try:
        with urllib.request.urlopen(req, timeout=1.5) as resp:
            return 200 <= resp.status < 400
    except (urllib.error.URLError, urllib.error.HTTPError, OSError, TimeoutError):
        return False


def _byg_forslag(handling_id: str) -> dict[str, str] | None:
    if handling_id == "ingen":
        return None
    tekst_par = reparation.FORSLAG_TEKSTER.get(handling_id)
    if not tekst_par:
        return None
    return {
        "id": handling_id,
        "titel": tekst_par[0],
        "tekst": tekst_par[1],
    }


def lav_handler(
    config: dict[str, Any], rep_manager: reparation.ReparationsManager
) -> type[BaseHTTPRequestHandler]:
    """Opret HTTP request handler bundet til config og ReparationsManager."""

    class HjaelperHandler(BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"

        def log_message(self, format: str, *args: Any) -> None:  # noqa: A002
            # Undgå at skrive tokens eller brugertekst i standard-log.
            pass

        def _send_cors_headers(self) -> None:
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header(
                "Access-Control-Allow-Headers",
                "Content-Type, X-Noedhjaelp-Token, Authorization",
            )
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")

        def _send_json(self, status_kode: int, payload: dict[str, Any]) -> None:
            body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
            self.send_response(status_kode)
            self._send_cors_headers()
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def _er_autoriseret(self) -> bool:
            forventet = str(config.get("auth_token") or "")
            if not forventet:
                return False
            header_token = self.headers.get("X-Noedhjaelp-Token", "").strip()
            if header_token and hmac.compare_digest(header_token, forventet):
                return True
            auth = self.headers.get("Authorization", "").strip()
            if auth.lower().startswith("bearer "):
                bearer_token = auth[7:].strip()
                if bearer_token and hmac.compare_digest(bearer_token, forventet):
                    return True
            return False

        def _laes_json_body(self) -> dict[str, Any] | None:
            try:
                laengde = int(self.headers.get("Content-Length", "0"))
            except ValueError:
                self._send_json(400, {"ok": False, "fejl": "Ugyldig Content-Length."})
                return None
            if laengde < 0 or laengde > MAX_BODY_BYTES:
                self._send_json(413, {"ok": False, "fejl": "Forespørgslen er for stor."})
                return None
            if laengde == 0:
                return {}
            raa = self.rfile.read(laengde)
            try:
                data = json.loads(raa.decode("utf-8"))
            except (UnicodeDecodeError, ValueError):
                self._send_json(400, {"ok": False, "fejl": "Ugyldig JSON."})
                return None
            if not isinstance(data, dict):
                self._send_json(400, {"ok": False, "fejl": "JSON-body skal være et objekt."})
                return None
            return data

        def do_OPTIONS(self) -> None:  # noqa: N802
            self.send_response(204)
            self._send_cors_headers()
            self.send_header("Content-Length", "0")
            self.end_headers()

        def do_GET(self) -> None:  # noqa: N802
            sti = self.path.split("?", 1)[0]
            if sti == "/api/sundhed":
                self._send_json(
                    200,
                    {"ok": True, "ollama": _tjek_ollama_sundhed(config)},
                )
                return
            self._send_json(404, {"ok": False, "fejl": "Ukendt sti."})

        def do_POST(self) -> None:  # noqa: N802
            sti = self.path.split("?", 1)[0]
            if sti not in ("/api/undersoeg", "/api/udfoer", "/api/giv_besked"):
                self._send_json(404, {"ok": False, "fejl": "Ukendt sti."})
                return

            if not self._er_autoriseret():
                self._send_json(
                    401, {"ok": False, "fejl": "Manglende eller ugyldig adgangskode."}
                )
                return

            body = self._laes_json_body()
            if body is None:
                return

            if sti == "/api/undersoeg":
                problem = str(body.get("problem") or "andet")[:80]
                skrevet = str(body.get("skrevet") or "")[:500]
                tjek_res = tjek.koer_tjek(config)
                maalt_tjek = tjek_res["tjek"]
                log_linjer = tjek_res.get("log") or []

                diag = ai.diagnosticer(problem, skrevet, maalt_tjek, log_linjer, config)
                valgt_id = diag["id"]
                forslag = _byg_forslag(valgt_id)
                token = (
                    rep_manager.udsted_token(valgt_id, problem, config)
                    if forslag is not None
                    else None
                )
                self._send_json(
                    200,
                    {
                        "ok": True,
                        "forklaring": diag["forklaring"],
                        "sikkerhed": diag["sikkerhed"],
                        "kilde": diag["kilde"],
                        "forslag": forslag,
                        "godkend_token": token,
                        "tjek_oversigt": tjek.lav_tjek_oversigt(maalt_tjek),
                    },
                )
                return

            if sti == "/api/udfoer":
                token = str(body.get("godkend_token") or "")
                try:
                    res = rep_manager.udfoer_med_token(token, config)
                except reparation.ReparationsFejl as err:
                    self._send_json(err.status_kode, {"ok": False, "fejl": err.besked})
                    return
                self._send_json(200, res)
                return

            if sti == "/api/giv_besked":
                problem = str(body.get("problem") or "")[:120]
                besked = str(body.get("besked") or "Der er brug for hjælp i huset.")[:500]
                sendt = reparation.send_besked(
                    config=config,
                    titel="Husets nødhjælp: besked fra hjemmet",
                    besked=besked,
                    problem=problem,
                    handling="",
                    hjalp=False,
                )
                self._send_json(200, {"ok": True, "besked_sendt": sendt})
                return

    return HjaelperHandler


def opret_server(
    config: dict[str, Any], rep_manager: reparation.ReparationsManager | None = None
) -> ThreadingHTTPServer:
    """Opret ThreadingHTTPServer uden at starte serve_forever."""
    manager = rep_manager or reparation.ReparationsManager()
    bind_host = str(config.get("bind_host") or "0.0.0.0")
    port = int(config.get("port", 8765))
    handler = lav_handler(config, manager)
    return ThreadingHTTPServer((bind_host, port), handler)


def main() -> None:
    parser = argparse.ArgumentParser(description="Husets nødhjælp HTTP API")
    parser.add_argument(
        "--config",
        default=os.environ.get("HJAELPER_CONFIG", "/config/config.json"),
        help="Sti til config.json",
    )
    args = parser.parse_args()
    config = indlaes_config(args.config)
    srv = opret_server(config)
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        srv.server_close()


if __name__ == "__main__":
    main()
