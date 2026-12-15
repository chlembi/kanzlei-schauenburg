# Kanzlei Schauenburg

Responsive Designvorschau für die Rechtsanwaltskanzlei von Martina Graß und Uwe Schüßler in Schauenburg-Breitenbach.

[Website auf GitHub Pages öffnen](https://chlembi.github.io/kanzlei-schauenburg/)

GitHub Pages veröffentlicht den Ordner `docs` aus dem Branch `main`. Änderungen in diesem Ordner gehen nach dem Push automatisch online.

## Lokal starten

Das Verzeichnis `docs` enthält die vollständige Website. Es gibt keine Build-Schritte und keine Laufzeitabhängigkeiten. Die Startseite lässt sich direkt öffnen oder über einen lokalen Server ansehen.

```sh
python3 -m http.server 8080 --directory docs
```

Danach [localhost:8080](http://localhost:8080) aufrufen. Bei statischem Hosting den Inhalt von `docs` als Webroot verwenden.

## Inhalte und Betrieb

- Team, Kontakt und Rechtsgebiete basieren auf [kanzlei-schauenburg.de](https://kanzlei-schauenburg.de/). Die Beispiele zu den Rechtsgebieten sind redaktionelle Vorschläge.
- Die Fotos IMG_5381_DxO.jpg und OLY52761_DxO.jpg stammen von der Kanzleiwebsite. Das Turmlogo ist eine vektorisierte Nachzeichnung auf Grundlage der dortigen PNG-Datei mit Schriftzügen auf Basis von Open Sans. Die Schriften DM Sans und Cormorant Garamond werden lokal geladen. Die SIL Open Font Licenses liegen in `docs/assets`.
- Die Telefon- und E-Mail-Links nutzen echte Kontaktdaten. Google Maps wird erst beim Klick auf die Routenplanung geöffnet.
- Die Vorschau enthält keine Analyse-Skripte, kein Kontaktformular und setzt selbst keine Cookies.
- Vor der Nutzung als offizielle Website bitte die Bildrechte, Texte und Kontaktdaten mit der Kanzlei abstimmen, vollständiges Impressum und Datenschutzhinweise ergänzen und den Entwurfsvermerk sowie die Suchmaschinen-Sperre in `index.html` prüfen.
