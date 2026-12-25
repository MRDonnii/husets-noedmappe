# Husets nødmappe

*A household emergency binder for Home Assistant: one content file becomes a dashboard card, a printable A4 PDF and a phone file that works with no internet. The texts are in Danish.*

Hvad gør familien, når noget i huset svigter, og ham eller hende, der plejer at ordne det, ikke er hjemme? Nødmappen svarer på det i 3-5 korte trin pr. side: røg og brand, kulilte, vand, strøm, alarm, varme, lys, døre, internet, bil og ventilation.

![Forsiden på en computer](docs/kort-pc.png)
![Siden om strøm på en telefon](docs/kort-telefon.png)
![Sider på papir](docs/papir.png)

Alle svar på billederne er opdigtede.

## Tre udgaver af det samme

- **Side i Home Assistant:** hurtig at slå op i, og her retter du svarene.
- **Papir:** en PDF i A4 med store tal og et ark mærkater til tavle, vand og teknik.
- **Telefon:** en PDF, der ligger på selve telefonen. Kortet laver den på stedet med de nyeste svar, og den virker, når internet, wifi og server er nede.

## Sæt det op

1. Åbn HACS, tryk på de tre prikker, og vælg **Brugerdefinerede arkiver**. Indsæt adressen på denne side, og vælg typen **Dashboard**.
2. Hent **Husets nødmappe**, og genindlæs siden i browseren. Home Assistant skal ikke genstartes.
3. Lav et nyt dashboard under **Indstillinger → Dashboards**, og kald det Nødmappe. Vælg sidetypen **Panel**, og tilføj kortet **Husets nødmappe**.
4. Åbn siden, og tryk på **Skriv det, der mangler**.

Teksterne på siderne rettes med blyanten på kortet. Der skal ikke skrives kode.

## Læg den på en iPhone

1. Tryk på **Til telefon og papir** og så **Gem på telefonen**. Sker der ikke noget i appen, så åbn siden i **Safari**.
2. Vælg **Gem i Arkiver**.
3. Vælg **På min iPhone**. Vælg ikke iCloud Drive, for den kan kræve internet.
4. Slå flytilstand til, og åbn **noedmappe.pdf** i appen **Arkiver**. Så ved du, at den virker.

Retter du noget, så gem filen igen. Den gamle kopi retter ikke sig selv.

## Private oplysninger

Svarene ligger i dashboardets egen opsætning, som kræver login. De ligger ikke i dette kort. Læg aldrig mappen i `/config/www`, for den kan læses uden login. Skriv aldrig koder i mappen. Skriv kun, hvor de ligger. Kortet advarer og gemmer ikke, hvis et svar ligner en kode, men det kan ikke fange alt.

Skriv gerne navn og telefonnummer sammen, for eksempel »Eksempel VVS, 00 00 00 04«. Så bliver nummeret til en knap, man kan ringe på.

## Lav filerne selv

Kræver Node 20 eller nyere.

```bash
npm install
npx playwright install chromium
npm run filer -- eksempel/eksempel.json ud
```

Det giver en PDF til papir, en PDF og en HTML-fil til telefonen og et ark mærkater. Kopier `eksempel/skabelon.json`, og skriv dine egne svar i den. Filer, der hedder noget med `.privat.json`, kommer ikke med på GitHub.

`npm run build` bygger kortet, og `npm test` prøver det. `test/browser` prøver kortet i en rigtig browser med opdigtede data.

## Godt at vide

Mappen er hjælp i farten og erstatter ikke fagfolk. Er der fare, så ring 112. Ikonerne er fra Material Design Icons (Apache 2.0).

## Nyheder i v0.3.0: Valgfri AI-hjælp

Hvis du har en lokal nødhjælpstjeneste kørende på hjemmenetværket, kan du tilføje `hjaelp` i kortets `indhold` med `adresser` og `token` (fx `http://homeassistant.local:8765`). Så vises knappen **Spørg husets AI om hjælp** både i Home Assistant-kortet og i den selvstændige telefon-HTML (`noedmappe-telefon.html`), mens papirudgaven og PDF'erne altid udelader token og i stedet forklarer, hvornår AI-hjælpen virker.
