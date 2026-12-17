# RACE.js · eksempel-webshop i React

RACE's eksempelprojekt til 2. semester IxD, forår 2027. RACE.js er en fiktiv tøjbutik: *Style without exceptions.*

Der er én branch pr. undervisningsgang, og hver branch bygger videre på den forrige. `main` er altid den nyeste gang.

| Branch | Gang | Nyt |
| --- | --- | --- |
| `race-02-components-props` | RACE 2: React - Components, Props & lister | Samme side som i RACE 1, nu i React: `Header`, `Footer`, `ProductCard` med props og `map()` |
| `race-03-state` | RACE 3: React - State & conditional rendering | Favorit-hjerte med `useState` og `aria-pressed`, og "Sold out"-badge med `stock === 0 &&` |

Produkterne ligger i `src/data/products.js`, og al CSS ligger i én fil, `src/styles.css`, ligesom i RACE 1.

## Sådan er projektet lavet

1. `npm create vite@latest webshop -- --template react`
2. Ryd op: slet `src/App.css`, `src/assets/` og `public/icons.svg`.
3. Omdøb `src/index.css` til `src/styles.css`, indsæt CSS'en fra RACE 1, og ret importen i `src/main.jsx`.
4. Ret `<title>` i `index.html`.
5. Kopiér `products.js` til `src/data/` og billederne til `public/images/`.

## Kør projektet

```bash
npm install
npm run dev
```
