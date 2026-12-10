# Mein Tagesbegleiter – Prototyp

Erinnerungs-App für Bewohnerinnen und Bewohner einer Einrichtung der Eingliederungshilfe (Trinken und Medikamente).

- `src/index.html` – die App (eine Datei, direkt im Browser lauffähig)
- `tools/login.html` + `tools/encrypt.mjs` – Passwort-Maske: die App wird mit dem Passwort verschlüsselt (AES-GCM, PBKDF2)
- `.github/workflows/pages.yml` – veröffentlicht die verschlüsselte Version auf GitHub Pages

## Funktionen
- **Start:** zwei große Schaltflächen „Trinken“ und „Medikamente“, darunter „Als Nächstes“.
- **Erinnerungsfenster:** Bild, freundlicher Ton, Vorlesen; „Erledigt“, „Später (10 Min.)“, „Ich brauche Hilfe“.
- **Mein Tag:** alle Erinnerungen des Tages mit Status.
- **Bereich für Betreuung** (Demo-PIN `1234`): Übersicht, Einrichtung von Trinkziel und geprüftem Medikamentenplan, Test, „Gerät abmelden“.

## Veröffentlichen mit Passwort (GitHub Pages)
1. **Settings → Secrets and variables → Actions → New repository secret**: Name `PAGE_PASSWORD`, Wert = das gewünschte Passwort (mind. 8 Zeichen).
2. **Settings → Pages → Source: „GitHub Actions“**.
3. **Actions → „GitHub Pages (mit Passwort)“ → Run workflow** (läuft danach bei jedem Push automatisch).
4. Adresse: `https://flxarts.github.io/mein-tagesbegleiter/`

Passwort ändern: Secret neu setzen und den Workflow erneut starten. Alte gespeicherte Anmeldungen werden dann ungültig.

Lokal testen: `PAGE_PASSWORD='...' node tools/encrypt.mjs` erzeugt `_site/index.html`.

## Grenzen
Nur erfundene Beispieldaten; die App erinnert nur. Trinkziel wird individuell eingetragen (kein Vorschlag).
Medikamenten-Erinnerungen sind nur aktiv, wenn der Plan als geprüft bestätigt ist.
Daten bleiben lokal im Browser (localStorage); es gibt keine echte Benachrichtigung an das Personal.
Die Passwort-Maske schützt die veröffentlichte Seite. Solange das Repository öffentlich ist, ist der Quelltext unter `src/` aber auf GitHub lesbar.
