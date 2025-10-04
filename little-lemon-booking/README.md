# Little Lemon – Table Booking (React + Vite)

Accessible, responsive booking form with validation, edge‑case handling, and tests.

## Features (mapped to rubric)

- **UX/UI:** clean layout, mobile‑first grid, clear hierarchy, focus styles, skip link.
- **Accessibility:** proper labels/`aria-*`, `role="alert"` for errors, `aria-live` for success, color‑contrast, keyboard‑friendly.
- **Unit tests:** Vitest + React Testing Library (`npm test`, `npm run coverage`).
- **Validation:** required fields, email pattern, date not in past, time must be available, guests 1–10, server‑style errors simulated.
- **Semantics & responsiveness:** landmarks (`header/main/footer`), responsive grid, reduced motion friendly.
- **Git:** ready for GitHub. See “Quick Start” and “Publish to GitHub”.
- **Code structure & comments:** small, focused components; comments in service; clear naming.
- **Edge cases:** past dates, unavailable times, dynamic time options when date changes; helpful error messages.
- **Docs:** this README + setup, scripts, and testing instructions.

## Quick Start

> Requires Node.js 18+ (LTS recommended).

```bash
npm install
npm run dev
```

Open the dev server URL shown in your terminal (usually `http://localhost:5173`).

## Scripts

- `npm run dev` – start Vite dev server
- `npm run build` – production build
- `npm run preview` – run the built app locally
- `npm test` – run unit tests in watch mode
- `npm run coverage` – test coverage report

## Project Structure

```
little-lemon-booking/
├─ public/
│  └─ logo.svg
├─ src/
│  ├─ components/
│  │  ├─ BookingForm.jsx
│  │  └─ BookingService.js
│  ├─ __tests__/
│  │  └─ BookingForm.test.jsx
│  ├─ App.jsx
│  ├─ main.jsx
│  └─ styles.css
├─ index.html
├─ package.json
├─ vite.config.js
├─ vitest.setup.js
└─ README.md
```

## How to run tests

```bash
npm install
npm test
```

## Publish to GitHub (CLI)

```bash
git init
git add .
git commit -m "Little Lemon booking: initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/little-lemon-booking.git
git push -u origin main
```

## Submit to Coursera

- **Project Title:** Little Lemon – Table Booking (React)
- **GitHub URL:** link to your repository
- Ensure the app runs with `npm install && npm run dev` and tests pass with `npm test`.

## Notes

- Times are generated deterministically per weekday to make tests stable.
- No server is required; a small service layer simulates API validation.
