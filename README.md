# Biostimulator Kieswijzer

Patiëntgerichte kieswijzer voor Soap: klik skin concerns aan en krijg direct
een gematchte biostimulatie/skinbooster-behandeling (Rejuran, Profhilo,
Profhilo Structura, Sculptra) op basis van een client-side scoring-systeem.
Puur statisch, geen backend, geen data opslag, geen build step.

## Structuur

- `index.html` — markup
- `css/styles.css` — alle styling
- `js/data.js` — behandelingen, skin concerns en scores (pas hier aan als de
  content of scoring wijzigt, zonder de logica in `app.js` te raken)
- `js/app.js` — rendering, event handling en de kiosk auto-reset

## Lokaal draaien

Dit project gebruikt gewone `<script>` tags (geen ES modules), dus je kan
`index.html` direct openen in de browser (dubbelklikken of "open with browser").

Wil je toch liever via een lokale server draaien (bijv. voor een realistischere
omgeving):

```bash
npx serve .
# of
python3 -m http.server
```

## Deployen op Vercel

Dit is een puur statisch project, dus er is geen build command of
`vercel.json` nodig.

1. Koppel deze map (of de repo waarin hij staat) aan een nieuw Vercel-project.
2. Laat "Framework Preset" op "Other" / "No Framework" staan.
3. Build command en output directory leeg laten — Vercel serveert `index.html`
   en de `css`/`js` mappen direct.
4. Deploy.

## Kiosk auto-reset

Voor gebruik op een tablet in de wachtkamer: zodra er minstens 1 skin concern
geselecteerd is, start een idle-timer (`IDLE_RESET_SECONDS` in `js/app.js`,
standaard 90 seconden). Bij elke klik/tik in de app wordt de timer opnieuw
gestart. Zonder interactie binnen die tijd valt de wizard automatisch terug
naar stap 1 (selectie gewist, scroll naar boven), zodat de volgende patiënt
weer fris begint.

## Embed

De code heeft geen dependencies op atsoap.com en kan later ook als iframe-src
op de website ingebed worden.
