# Northstar — Semantic HTML5 & Accessible Dashboard

A focused one-day implementation of an enterprise dashboard foundation using **HTML5, CSS, and vanilla JavaScript**.

## Pages and components

- `index.html` — overview dashboard, KPI cards, activity table, native modal dialogs.
- `reports.html` — reports page with accessible search and status filters.
- `settings.html` — profile form and notification preferences.
- `components/modal.html` — reusable native dialog pattern.
- `components/form-controls.html` — reusable accessible form patterns.
- `styles.css` — responsive dashboard styling and visible keyboard focus.
- `app.js` — mobile navigation, native dialogs, and client-side form validation feedback.

## Run locally

No build tools or dependencies are required.

1. Download and extract the project.
2. Open `index.html` in a browser, or use VS Code **Live Server**.
3. Navigate between Overview, Reports, and Settings.

## Accessibility checklist

- Semantic landmarks: `header`, `nav`, `main`, `aside`, `section`, `article`, and `footer`.
- One page-level `h1`, followed by logically nested headings.
- Skip-to-main-content link and visible `:focus-visible` styles.
- Navigation labels and `aria-current="page"` for the active page.
- Data tables use captions, column headers, and row headers.
- Form controls have programmatically associated labels, fieldsets, legends, and native validation.
- Native `<dialog>` is labelled by its heading and opened with `showModal()`.
- Mobile menu exposes its state with `aria-expanded` and `aria-controls`.
- Status messages use `role="status"` and `aria-live="polite"`.
- Reduced-motion preference is respected.

## Notes / scope

This is a front-end structural prototype. Form submission displays validation feedback only; no API, database, authentication, or real report generation is connected. Replace sample dashboard values with real data when integrating a backend.

## Suggested verification

- Test keyboard-only navigation (Tab, Shift+Tab, Enter, Space, Escape).
- Test at narrow mobile widths.
- Run the pages through the W3C Nu HTML Checker.
- Run axe DevTools or Lighthouse accessibility checks.
- Verify screen-reader announcements with NVDA or VoiceOver.

## Publish to GitHub

Create an empty repository on GitHub, then run these commands from this project folder:

```bash
git init
git add .
git commit -m "Build accessible semantic HTML5 dashboard"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/semantic-html5-accessible-dashboard.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username and use the repository URL shown by GitHub.
