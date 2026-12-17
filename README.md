# Purple – Login & Booking flows

Login and booking screens built from the Figma design.

## Run locally

```bash
npm install
npm run dev
```

## Project structure

```
src/
  main.jsx          # app entry, sets up the router
  App.jsx           # all routes (one per screen)
  index.css         # global styles + design tokens (colors, fonts)
  components/       # small reusable pieces (buttons, inputs, ...)
  pages/
    Login/          # login screen (Login.jsx + Login.css)
    Booking/        # booking screens (Booking.jsx + Booking.css)
  assets/           # images and icons exported from Figma
```

Each screen has its own folder with its JSX and its CSS file, so styles stay next to the markup they belong to.

## Deploy

Deployed on Vercel. `vercel.json` sends every path to `index.html` so routes like `/booking` work on refresh.
