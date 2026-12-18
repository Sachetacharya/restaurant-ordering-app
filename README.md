# Spice Route Kitchen — Restaurant Online Ordering App

A mobile-first Progressive Web App for browsing a restaurant menu, building a cart, and
checking out — built for the Software Engineer technical assessment (Restaurant Online
Ordering Application).

Built with **Angular 15** and **PrimeNG**, entirely client-side: menu data is a static JSON
fixture, and the cart/last order are persisted to `localStorage`. No backend is required.

## Running locally

```bash
npm install
npm start        # ng serve, http://localhost:4200
```

Production build:

```bash
npm run build    # output in dist/restaurant-ordering-app
```

## Architecture

- **NgModules with lazy-loaded feature modules**, not standalone components. The brief
  targets Angular 13–15, and standalone components only became stable in Angular 15, so
  NgModules keep the app buildable across the full supported range.
  - `core/` — singleton services (`MenuService`, `CartService`, `OrderService`), models,
    and the pure `calculateTotals` pricing util.
  - `shared/` — `SharedModule` aggregates `CommonModule`, `FormsModule`, `RouterModule`
    and all PrimeNG modules used by feature pages, plus the reusable presentational
    components (`app-header`, `app-bottom-nav`, `app-food-item-card`,
    `app-quantity-stepper`).
  - `features/{home,menu,cart,checkout,orders}` — one lazy-loaded route each.
- **State**: `CartService` holds cart lines in a `BehaviorSubject`, mirrored to
  `localStorage` on every mutation and restored on load. Line items are keyed by
  menu item + selected options, so the same dish with different customizations becomes
  separate cart lines.
- **Routing-driven header/title**: `AppComponent` renders a single fixed header and
  bottom nav around `<router-outlet>`; the header reads `title`/`showBack`/`variant`
  from route `data` so each feature module doesn't need to know about the shell.
- **Item customization**: the item detail dialog (opened from any food card) renders
  option groups (single or multi-select) driven entirely by the menu JSON, validates
  required groups before allowing "Add to cart", and computes the live unit price from
  selected option deltas.

## Design choices worth calling out

- **No external/hotlinked food photography.** Dishes are represented with an emoji on a
  gradient tile instead. This keeps the PWA fully offline-capable (no image requests to
  cache or fail) and avoids using photos without a license. Swapping in real photography
  only requires changing the `image` field in `assets/data/menu.json` and the card/dialog
  templates that render it.
- **Pickup vs. delivery pricing** is computed by a single pure function
  (`core/utils/pricing.util.ts`) so the cart page, checkout page, and order confirmation
  can never disagree on totals.
- **PWA**: added via `ng add @angular/pwa` (service worker + manifest), with branded
  icons generated from a single SVG. The service worker only runs in production builds
  (`ng build`) since `ServiceWorkerModule.register(..., { enabled: !isDevMode() })`.

## Functional coverage

Home → browse categories → search → item detail → add to cart → adjust quantities →
cart review → checkout (customer details, delivery/pickup, address) → order review →
place order → confirmation, all without a backend. The full flow has been exercised
end-to-end against both the dev server and the live deploy (category filter, search,
pricing math including the free-delivery threshold, pickup vs. delivery, cart-clearing
after an order is placed, and the service worker registering in the production build).

## Deployment

The project builds to static files (`dist/restaurant-ordering-app`), so any static host
works. Config is already in the repo for the three common options:

**Vercel** (`vercel.json` included)
```bash
npm i -g vercel
vercel        # first deploy, follow the prompts
vercel --prod
```

**Netlify** (`netlify.toml` included)
```bash
npm i -g netlify-cli
netlify deploy --build          # preview
netlify deploy --build --prod   # production
```

**GitHub Pages** (served from a project subpath, e.g. `username.github.io/restaurant-ordering-app`)
```bash
npm run build:gh-pages          # builds with --base-href /restaurant-ordering-app/,
                                 # adds 404.html (SPA fallback) and .nojekyll
npx angular-cli-ghpages --dir=dist/restaurant-ordering-app
```
If your repo name differs from `restaurant-ordering-app`, update the `--base-href` in
the `build:gh-pages` script in `package.json` to match before running it.

### Submission

- **Full name**: Sachet Acharya
- **GitHub repo**: `<add once pushed>`
- **Live app**: https://spice-route-kitchen-ordering.netlify.app
