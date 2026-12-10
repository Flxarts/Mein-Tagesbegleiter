# Mein Tagesbegleiter – Prototyp

Erinnerungs-App für Bewohnerinnen und Bewohner einer Einrichtung der Eingliederungshilfe (Trinken und Medikamente).
Eine einzige Datei: `index.html` im Browser öffnen (Smartphone oder Tablet). Keine Installation nötig.

- **Start:** zwei große Schaltflächen „Trinken“ und „Medikamente“, darunter „Als Nächstes“.
- **Erinnerungsfenster:** Bild (Wasserglas / Tablettenbox), freundlicher Ton, Vorlesen; Antworten „Erledigt“, „Später (10 Min.)“, „Ich brauche Hilfe“.
- **Mein Tag:** alle Erinnerungen des Tages mit Status.
- **Bereich für Betreuung** (Demo-PIN `1234`): Übersicht, wer bestätigt hat oder Unterstützung braucht; Trinkziel und geprüften Medikamentenplan einrichten; Erinnerungen testen.

Grenzen: nur erfundene Beispieldaten; die App erinnert nur. Trinkziel wird individuell eingetragen (kein Vorschlag).
Medikamenten-Erinnerungen sind nur aktiv, wenn „Geprüft von“ und „Geprüft am“ ausgefüllt und der Abgleich mit dem geprüften Plan bestätigt ist.
Daten bleiben lokal im Browser (localStorage); es gibt keine echte Benachrichtigung an das Personal.
