# Mein Tagesbegleiter – Prototyp

Erinnerungs-App für Bewohnerinnen und Bewohner einer Einrichtung der Eingliederungshilfe (Trinken und Medikamente).

- `src/index.html` – die App (Quelltext, direkt im Browser lauffähig)
- `docs/index.html` – die veröffentlichte, mit Passwort verschlüsselte Version (GitHub Pages, Ordner `/docs`)
- `tools/` – Passwort-Maske und Verschlüsselung

## Funktionen
- **Start:** zwei große Schaltflächen „Trinken“ und „Medikamente“, darunter „Als Nächstes“.
- **Erinnerungsfenster:** Bild, freundlicher Ton, Vorlesen; „Erledigt“, „Später (10 Min.)“, „Ich brauche Hilfe“.
- **Mein Tag:** alle Erinnerungen des Tages mit Status.
- **Bereich für Betreuung** (Demo-PIN `1234`): Übersicht, Einrichtung von Trinkziel und geprüftem Medikamentenplan, Test, „Gerät abmelden“.

## Veröffentlichen (GitHub Pages)
Settings → Pages → „Deploy from a branch“, Ordner `/docs`. Adresse: `https://flxarts.github.io/mein-tagesbegleiter/`

Nach Änderungen an der App oder für ein neues Passwort die geschützte Version neu erzeugen:
`PAGE_PASSWORD='neues-passwort' node tools/encrypt.mjs && mv _site/index.html docs/index.html`
Das Passwort selbst steht nicht im Repository.

## Grenzen
Nur erfundene Beispieldaten; die App erinnert nur. Trinkziel wird individuell eingetragen (kein Vorschlag).
Medikamenten-Erinnerungen sind nur aktiv, wenn der Plan als geprüft bestätigt ist.
Daten bleiben lokal im Browser (localStorage); es gibt keine echte Benachrichtigung an das Personal.
Die Passwort-Maske schützt die veröffentlichte Seite. Solange das Repository öffentlich ist, ist der Quelltext unter `src/` aber auf GitHub lesbar.
