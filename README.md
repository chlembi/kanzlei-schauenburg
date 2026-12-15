# Kanzlei Schauenburg

Responsive Designvorschau für die Rechtsanwaltskanzlei von Martina Graß und Uwe Schüßler in Schauenburg-Breitenbach.

[Designvorschau ansehen](https://schauenburg-entwurf.chlembi.chatgpt.site)

## Lokal starten

Das Verzeichnis `dist` enthält die vollständige Website. Es gibt keine Build-Schritte und keine Laufzeitabhängigkeiten. Die Startseite lässt sich direkt öffnen oder über einen lokalen Server ansehen.

```sh
python3 -m http.server 8080 --directory dist
```

Danach [localhost:8080](http://localhost:8080) aufrufen. Bei statischem Hosting den Inhalt von `dist` als Webroot verwenden.

## Inhalte und Betrieb

- Team, Kontakt und Rechtsgebiete basieren auf [kanzlei-schauenburg.de](https://kanzlei-schauenburg.de/). Die Beispiele zu den Rechtsgebieten sind redaktionelle Vorschläge.
- Die Fotos IMG_5381_DxO.jpg und OLY52761_DxO.jpg stammen von der Kanzleiwebsite. Das Turmlogo ist eine vektorisierte Nachzeichnung auf Grundlage der dortigen PNG-Datei mit Schriftzügen auf Basis von Open Sans. Die Schriften DM Sans und Cormorant Garamond werden lokal geladen. Die SIL Open Font Licenses liegen in `dist/assets`.
- Die Telefon- und E-Mail-Links nutzen echte Kontaktdaten. Google Maps wird erst beim Klick auf die Routenplanung geöffnet.
- Die Vorschau enthält keine Analyse-Skripte, kein Kontaktformular und setzt selbst keine Cookies.
- Vor der Nutzung als offizielle Website bitte die Bildrechte, Texte und Kontaktdaten mit der Kanzlei abstimmen, vollständiges Impressum und Datenschutzhinweise ergänzen und den Entwurfsvermerk sowie die Suchmaschinen-Sperre in `index.html` prüfen.
