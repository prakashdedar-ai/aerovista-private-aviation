# AEROVISTA — Private Aviation Website

A responsive React + TypeScript + Vite landing page for a private charter enquiry concept.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
1. Extract the ZIP.
2. Open the `aerovista` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Project structure

```text
aerovista/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── styles.css
    └── components/
        └── SectionHeading.tsx
```

## Before publishing
- Replace `hello@aerovista.example` in `src/App.tsx` with your actual business email. The `.example` address is a placeholder.
- Replace the demo brand copy, aircraft imagery and contact details with accurate, authorized business information.
- The hero uses the film and still asset URLs from the supplied component brief (`systra.tools/templates/private-charter`). If those assets are unavailable, the hero falls back to its dark background and poster/other images remain optional. Use images/video you own or have permission to use.
- The enquiry form opens the visitor's email app using `mailto:`. It does not store submissions, send them to a server, or create bookings. To receive enquiries automatically, connect a form backend/service and add server-side validation and spam protection.
- This is a front-end presentation template, not an aircraft operator, booking platform, quote engine, or payment system. Verify any aviation-related claims and legal requirements before using it commercially.

## Main customization points
- Brand name, copy, form email and fleet entries: `src/App.tsx`
- Colors, typography, responsive layout: `src/styles.css`
- Page metadata and title: `index.html`
