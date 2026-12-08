#!/bin/zsh
# Startet die Aufklaerung auf dem Mac per Doppelklick: baut die App, startet die
# Spracherkennung fuer Dolmetscher, Transkriptionsassistent und Roboter (falls uv vorhanden
# ist), weckt Ollama und oeffnet
# die Steuerung im Browser. Beenden: dieses Fenster schliessen oder Strg+C.
#
# Fuer das Praxisnetz (andere Geraete duerfen zugreifen) im Terminal starten mit:
#   "./Aufklaerung starten.command" --netz --oeffnen

cd "$(dirname "$0")" || exit 1
# Per Doppelklick fehlen sonst die Orte, an denen Node, uv und Ollama liegen.
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"

fehler() {
  echo
  echo "Start fehlgeschlagen: $1"
  echo "Dieses Fenster kann geschlossen werden."
  read -r "?Weiter mit der Eingabetaste ..."
  exit 1
}

command -v node >/dev/null || fehler "Node.js fehlt. Bitte von https://nodejs.org installieren."

if [ ! -d node_modules ]; then
  echo "Erste Einrichtung, bitte einen Moment Geduld ..."
  npm install || fehler "npm install hat nicht geklappt (Meldung oben)."
fi
npm run build || fehler "Der Build hat nicht geklappt (Meldung oben)."

# ---- Dolmetscher und Transkriptionsassistent: Spracherkennung und Sprachmodell (freiwillig) ----
erkennung=""
if curl -s -o /dev/null --max-time 2 http://127.0.0.1:8178/; then
  echo "Spracherkennung laeuft schon."
elif command -v uv >/dev/null; then
  echo "Starte die Spracherkennung (beim ersten Mal wird das Modell geladen, rund 1,6 GB) ..."
  uv run sprachdienst/erkennung.py &
  erkennung=$!
else
  echo "Hinweis: uv fehlt, Dolmetscher und Transkription bleiben ohne Spracherkennung (https://docs.astral.sh/uv/)."
fi

if ! curl -s -o /dev/null --max-time 2 http://127.0.0.1:11434/; then
  if [ -d /Applications/Ollama.app ]; then
    echo "Starte Ollama fuer die Uebersetzung ..."
    open -g -a Ollama
  else
    echo "Hinweis: Ollama laeuft nicht: keine Uebersetzung, keine Dokumentation (https://ollama.com)."
  fi
fi

# Beim Beenden die hier gestartete Spracherkennung mit beenden.
aufraeumen() {
  [ -n "$erkennung" ] && kill "$erkennung" 2>/dev/null
}
trap aufraeumen EXIT
trap 'exit 0' INT TERM

if [ $# -eq 0 ]; then
  node server/start.mjs --oeffnen
else
  node server/start.mjs "$@"
fi
