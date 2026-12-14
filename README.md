# vis-à-vis · 3D-Rundgang · GitHub-Pages-Paket

Stand 60, Gäste-WCs nach dem Moodboard in Person · 14.12.2026.

Dieses Paket enthält den vollständigen Rundgang mit 73 Panorama-Standorten,
150 gerichteten Bodenverbindungen, EG und UG sowie dem vierseitigen Architekturplan.
Sieben UG-Ansichten sind aus dem neuen Gäste-WC-Modell gerendert. Die übrigen
66 Bilder und der geprüfte Viewer stammen aus der bisherigen Fassung.
Die bisherige öffentliche Rundgangs-Webseite wurde dafür nicht aktualisiert.

## Auf GitHub Pages verwenden

1. ZIP vollständig entpacken. Die Dateien **im** entpackten Ordner gehören in
   den Hauptordner eines eigenen GitHub-Repositories; `index.html` muss dort
   direkt liegen. Den ganzen Bilderordner und den Planordner mitnehmen.
2. Zum Übertragen vieler Dateien eignet sich GitHub Desktop: Dateien kopieren,
   committen und pushen. Das ZIP selbst ist kein Website-Einstieg.
3. Im Repository **Settings → Pages → Build and deployment** öffnen.
4. **Deploy from a branch**, Branch **main**, Ordner **/(root)** wählen und speichern.
5. Nach der Veröffentlichung den von GitHub unter Pages angezeigten Link öffnen.

Die Datei `.nojekyll` ist enthalten. Es gibt keinen Build-Schritt, keine
Paketinstallation, keinen API-Schlüssel und keine Abhängigkeit von der alten Site.
Alle Laufzeitpfade sind relativ und funktionieren auch unter einem Repository-Unterpfad.

Offizielle Anleitung:
https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Lokal auf dem Mac ansehen

ZIP vollständig entpacken und `Start_Mac.command` starten. Der Starter verwendet
vorhandenes Ruby oder Python 3, startet nur auf 127.0.0.1 und installiert nichts.
Terminal offen lassen; Ctrl+C beendet den lokalen Server. Für die WebGL-Panoramen
ist ein lokaler Webserver zuverlässiger als `index.html` über file:// zu öffnen.
Die Browserprüfungen ersetzen keinen Test auf physischer Mac-Hardware.

Alternativ im Paketordner: `python3 -m http.server 8000 --bind 127.0.0.1`, danach
http://127.0.0.1:8000/ im Browser öffnen.

## Bedienung

Auf sichtbaren begehbaren Boden klicken oder tippen: benachbarten Standort öffnen.
Ziehen: umsehen. Trackpad vertikal: hoch/runter schauen, horizontal: links/rechts.
Pinch: zoomen. Ortsmenü und „Von hier erreichbar“ bieten direkte Alternativen.
Der Rundgang besteht aus gerenderten Panorama-Standorten, nicht aus einem freien 3D-Spielmodell.

## Inhalt und Prüfung

Neue Gäste-WCs: Eiche, schwarz gerahmte Spiegel, dunkelgrüne Fliesenfelder,
Keramikbecken und schwarze Pendelleuchten mit warmer Innenseite.
Originalmodelle, Architekturplan und übrige Einrichtung wurden nicht geändert.
Blender-Master, interne Projektunterlagen und Zugangsdaten sind nicht Bestandteil dieses Pakets.
Prüfsummen der Paketdateien stehen in `SHA256SUMS.json`.
