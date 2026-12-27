# Moin Doko 1.2

- `app/engine.js` Regeln, Hochzeit, Abrechnung (ohne Oberfläche)
- `app/gegner.js` die drei Stufen der Computergegner, `app/bots.js` ihre Grundregeln
- `app/berater.js` beste Karte für den Tipp (Buchregeln plus Probespiele), `app/tipp.js` Begründungen
- `app/figuren.js` Spielfiguren, `app/statistik.js` Statistik
- `app/ereignisse.js` Einblendungen für Fuchs, Karlchen, Doppelkopf
- `app/regelkunde.js` Bildschirme des Lehrgangs mit Schaubildern, Stichen und Fragen, `app/uebung.js` sechs Probespiele mit festen Karten
- `skript/teil1.md`, `skript/teil2.md` alle Texte des Lehrgangs. Nach einer Änderung `node skript/bauen.mjs` ausführen, das schreibt `app/lehrtexte.js`
- `app/karten.js` gezeichnetes Kartenblatt
- `app/app.js`, `app/index.html` Oberfläche
- `pwa/` dieselbe App mit Manifest und Offline-Betrieb, zum Hochladen auf einen eigenen Webspace (https)
- `test/` Prüfungen: `npm test` (Node 20 oder neuer, keine weiteren Pakete)

## Neue Version herausgeben

1. In `app/` ändern, dann die Versionsnummer an drei Stellen erhöhen: `package.json`, `pwa/sw.js` und `app/index.html` (ein Test prüft, dass sie übereinstimmen).
2. Auf den Zweig `main` hochladen. GitHub prüft alles mit `npm test`, baut `pwa/` und stellt die App auf GitHub Pages online. Schlägt ein Test fehl, bleibt die alte Version online.
3. Für eine Datei zum Weitergeben eine Marke wie `v1.2.3` setzen. GitHub baut dann `Doppelkopf.html` und legt sie unter „Releases“ ab.

Die fertigen Dateien in `pwa/` und `Doppelkopf.html` werden gebaut und stehen deshalb nicht im Repository.

## Selbst bauen und starten

`sh pwa-bauen.sh` baut `pwa/`, `sh einzeldatei-bauen.sh` baut `Doppelkopf.html` (beides unter Linux).
Lokal starten: `npm start`, dann http://localhost:8080 öffnen.
Installieren auf dem Handy: Adresse der App öffnen, „Zum Startbildschirm hinzufügen“.

## Datenschutz

Die App baut keine Verbindung zu fremden Servern auf. Wird sie über GitHub Pages geöffnet, kommt sie von GitHub, und GitHub sieht dabei wie jeder Webserver die IP-Adresse. `Doppelkopf.html` läuft ganz ohne Internet. Schriften und Bilder liegen in der App, Spielstände nur im Browser. In `Doppelkopf.html` und `pwa/` verbietet eine Content-Security-Policy zusätzlich jede Verbindung zu fremden Servern. `einzeldatei-bauen.sh` bricht ab, wenn doch eine Adresse im Code auftaucht. Schriften: Alegreya Sans und Grenze Gotisch, SIL Open Font License, siehe `fonts/`.

## Quelle

Regeln, Lehrgang und Tipps bauen auf diesem Buch auf: Hermann Wahlers, „Doppelkopf“, BoD – Books on Demand, Norderstedt 2023, ISBN 9783758397868. Die Texte der App sind selbst geschrieben.
