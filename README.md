# Wohin ab Berlin

Ein Entweder-oder-Spiel, das aus 40 europäischen Städten dein nächstes Reiseziel findet. Zuerst fragt es Reisezeitraum, Nächte, Reisende und Budget ab und lässt nur Städte mitspielen, die dazu passen. Zum Ergebnis zeigt es die drei günstigsten Direktflüge ab Berlin (BER).

## Aufs iPhone

1. Die App-Adresse in Safari öffnen: https://8k9ktb2trf-code.github.io/reiseziel-app/
2. „Teilen“ und dann „Zum Home-Bildschirm“ wählen.

Die Adresse funktioniert, sobald GitHub Pages eingeschaltet ist (Settings → Pages → Deploy from a branch → `main`, `/ (root)`).

## Technik

- `index.html`: die ganze App, ohne Build-Schritt
- `sw.js`: macht das Spiel offline nutzbar
- `manifest.webmanifest`, `icons/`: Name und Symbol
- `fonts/`: Schrift Overpass (SIL Open Font License, siehe `fonts/OFL.txt`)

Die Preise kommen live von der öffentlichen Kiwi.com-Schnittstelle `mcp.kiwi.com`. Ohne Verbindung zeigt die App keine Flüge, damit nie Preise zu falschen Daten erscheinen.

## Woher die Angaben kommen

- **Erreichbarkeit und Budget:** vier Sammelabfragen bei Kiwi.com für alle 40 Städte und die Ausweichflughäfen (`karte()`). Das Budget gilt für die Anreise aller Reisenden, ohne Unterkunft.
- **Wetterfragen:** `KL` enthält Tageshöchstwerte und Regentage je Monat (NOAA GHCN-Daily, 2006–2025) und die Klarheit des Himmels (NASA POWER). `WENN` legt fest, wann Antworten wie „Sonne auf der Haut“ zutreffen. Näherungen: Bologna nutzt Verona, Pristina nutzt Skopje mit Höhenkorrektur, Kopenhagen nutzt Malmö.
- **Ausweichflughäfen:** `ZUG` listet Orte mit Direktzug bis 1,5 Stunden zum Ziel. Fahrzeiten (schnellste Züge) und Zugpreise sind Richtwerte, Stand Dezember 2026.

Lokal starten: `python3 -m http.server` und http://localhost:8000 öffnen.
