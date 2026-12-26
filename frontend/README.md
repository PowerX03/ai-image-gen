# AI Image Generator: frontend

React and Vite version of the site in `../AI-Image-Web`. It talks to the same FastAPI backend.

## Run it

Needs Node.js 22.12 or newer.

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | ESLint |

## Backend URLs

The defaults match the original site: `/generate` and sign-in use the ngrok tunnel, and
`/image-to-text` uses `http://127.0.0.1:8000`. To change them, copy `.env.example` to `.env.local`,
edit it, then restart the dev server. The values are fixed at build time, so rebuild after a change.

If the backend cannot be reached, sign-in falls back to demo mode (`demo` / `demo123`). Demo accounts
are stored unencrypted in the browser and are for demonstrations only.

## Structure

```text
src/
├── assets/images/   Artwork and noise texture
├── components/
│   ├── auth/        Login and signup form parts
│   ├── layout/      Header, page shells, focus handling
│   ├── studio/      Settings panels, preview stage, history
│   └── ui/          Buttons, fields, image picker, alert
├── context/         Session and toast providers
├── hooks/           Form, request, image file and history state
├── pages/           One component per screen
├── services/        API calls and session storage
├── styles/          Design tokens and stylesheets
└── utils/           Mode settings, validation, formatting
```

## Deploy

`dist/` is a static site. It works from any folder because assets use relative URLs and routes use the
URL hash (`#/img2img`), so the host needs no rewrite rules.
