# dLinQ op je iPhone (via GitHub Pages)

De app staat dan op je eigen GitHub-pagina en zet je op je beginscherm. Hij opent schermvullend, werkt zonder internet en bewaart je begrippen op de telefoon zelf.

## 1. Op GitHub zetten (eenmalig, op de computer)

1. Ga naar github.com en kies **New repository**.
2. Naam: `dlinq`. Zet hem op **Public** (gratis GitHub Pages werkt alleen met een openbare repository). Er staan alleen de app-bestanden in. Je begrippen staan nooit op GitHub, alleen op je telefoon.
3. Klik op **Create repository** en daarna op **uploading an existing file**.
4. Sleep deze bestanden erin: `index.html`, `manifest.webmanifest`, `sw.js`, `icon-180.png`, `icon-192.png`, `icon-512.png`. Dit LEESMIJ-bestand mag mee, dat hoeft niet. Klik op **Commit changes**.
5. Ga naar **Settings → Pages**. Kies bij *Source* **Deploy from a branch**, branch **main**, map **/ (root)** en klik op **Save**.
6. Na een minuut of twee staat de app op `https://GEBRUIKERSNAAM.github.io/dlinq/`. Op dezelfde pagina verschijnt de link.

## 2. Op het beginscherm zetten (iPhone)

1. Open de link in **Safari**. Andere browsers kunnen dit op de iPhone minder goed.
2. Tik op het deelknopje (vierkantje met pijl) en kies **Zet op beginscherm**, daarna **Voeg toe**.
3. Open dLinQ voortaan via het icoon. Dan draait hij als losse app, ook zonder internet.

## 3. Je lijst overzetten uit de Claude-versie

De app op je beginscherm heeft zijn eigen opslag en begint met de drie voorbeelden.

1. Open dLinQ in Claude, ga naar **Delen** en tik op **Kopiëren**.
2. Open dLinQ via het icoon, ga naar **Delen** en plak de tekst bij **JSON inlezen**.
3. Tik op **Samenvoegen**. De voorbeelden verwijder je met **Voorbeelden verwijderen**.

## 4. Reservekopie

Ga onder **Delen** naar **Opslaan als bestand** en kies **Bewaar in Bestanden** (iCloud Drive). Terugzetten: **Delen → bestand kiezen → Samenvoegen**. Onder de knop zie je de datum van je laatste reservekopie.

Verwijder je het icoon van het beginscherm, dan is je lijst ook weg. Maak dus eerst een reservekopie.

## 5. Een nieuwe versie

Upload de nieuwe bestanden in dezelfde repository (**Add file → Upload files**; bestaande bestanden worden overschreven). De app haalt de nieuwe versie op de achtergrond op: sluit dLinQ helemaal af en open hem opnieuw, eventueel twee keer. Het versienummer staat onderaan bij **Delen**.
