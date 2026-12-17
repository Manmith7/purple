# Purple – Login & Booking flows

The login and booking flows from the Figma design, built with React + Vite and plain CSS.
There is no backend: accounts, calls and hours are mock data, so every screen can be clicked through.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run lint
```

## Walk through the flows

| Path | What you see |
| --- | --- |
| `/` | Landing page. "Sign In" / "Join" open the login popup |
| `/login` | Sign in / sign up popup over the blurred landing page |
| `/website` | "Here's your website" preview + colour/font picker (after a new account fills in the profile step) |
| `/bookings` | Intro the first time. After you save your hours it becomes the calls dashboard |
| `/bookings/availability` | Weekly hours, days off, booking rules, pricing tab |

### Demo data

- **Existing account:** `aanya@example.com` / `Creator@123` (goes straight to bookings)
- **New account:** any other email, then a password like `Strong@123` (goes to profile, then the website preview)
- **Phone login:** any number, OTP code `123456`
- **Username taken:** `aanya` (shows suggestions)
- **"Today"** is fixed to Mon, Oct 5 2026 to match the design

### States that depend on the clock

The call reminders are time-based in the design, so the URL turns them on:

- `/bookings?call=soon`: the call starts in 10 min (join window opens)
- `/bookings?call=live`: the call has started

To see the bookings intro again, clear the `bookings-set-up` key from localStorage.

## Project structure

```
src/
  main.jsx              # app entry, sets up the router
  App.jsx               # all routes
  index.css             # design tokens (colours, fonts) + resets
  data/
    mockAuth.js         # fake accounts / OTP for the login flow
    bookings.js         # requests, calls, hours, rules + small format helpers
  components/           # shared pieces
    Button, TextField, ErrorMessage      # login form parts
    DashboardLayout, Sidebar             # frame for the bookings pages
    Modal, Toast, CallNotification
  pages/
    Landing/            # lo-fi page behind the login popup
    Login/              # login popup, one file per step in steps/
    Profile/            # "Complete your profile" + photo crop popup
    Website/            # website preview + customizer
    Bookings/           # intro (first time) and Calls/ (dashboard, side panel, decline popup)
    Availability/       # weekly hours, copy popover, days-off calendar, rules, unsaved-changes popup
  assets/               # icons and images exported from Figma
```

Each page keeps its JSX and CSS in the same folder. Shared dashboard styles (buttons, chips, popups) are in `components/DashboardLayout.css`.

## Deploy

Built for Vercel. `vercel.json` sends every path to `index.html`, so routes like `/bookings` still work after a refresh.
