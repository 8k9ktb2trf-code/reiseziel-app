# Wohin ab Berlin

Ein Entweder-oder-Spiel, das aus 40 europäischen Städten dein nächstes Reiseziel findet. Zum Ergebnis zeigt es die drei günstigsten Direktflüge ab Berlin (BER).

## Aufs iPhone

1. Die App-Adresse in Safari öffnen: https://8k9ktb2trf-code.github.io/reiseziel-app/
2. „Teilen“ und dann „Zum Home-Bildschirm“ wählen.

Die Adresse funktioniert, sobald GitHub Pages eingeschaltet ist (Settings → Pages → Deploy from a branch → `main`, `/ (root)`).

## Technik

- `index.html`: die ganze App, ohne Build-Schritt
- `sw.js`: macht das Spiel offline nutzbar
- `manifest.webmanifest`, `icons/`: Name und Symbol
- `bilder/`: Fotos von Wikimedia Commons, auf das App-Format zugeschnitten. Urheber, Lizenz und Quelle stehen in der App unter dem Foto und in `index.html` (`BILD`). Städte ohne Foto zeigen eine Zeichnung.
- `fonts/`: Schrift Overpass (SIL Open Font License, siehe `fonts/OFL.txt`)

Die Preise kommen live von der öffentlichen Kiwi.com-Schnittstelle `mcp.kiwi.com`. Ohne Verbindung zeigt die App keine Flüge, damit nie Preise zu falschen Daten erscheinen.

Lokal starten: `python3 -m http.server` und http://localhost:8000 öffnen.
