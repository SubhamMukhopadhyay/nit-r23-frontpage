# NiT Front Page

**Instant lab cover page PDF generator for all Narula Institute of Technology B.Tech departments (R23, Semesters 1–8).**

Live at **[nit-frontpage.vercel.app](https://nit-frontpage.vercel.app)**

---

## Features

- **Exact Template Fidelity** — Matches the official Narula Institute of Technology A4 lab cover sheet layout, including the corner graphic, border, NiT logo, **Algerian** heading, **Calibri Light** address, divider rule, and aligned student details block.
- **All 11 B.Tech Departments (R23)** — Verified practical/lab course names and exact paper codes across all 8 semesters (88 semesters, 437 courses total):
  - **Engineering:** CSE, ECE, IT, EE, CE, ME, ECS, CST, CSBS
  - **Specialisations:** CSE (AI & ML), DS
- **Cascading Animated Dropdowns** — Pick your **Department → Semester → Subject & Paper Code** with smooth custom menus, course code badges, and full keyboard support.
- **Live A4 Preview** — Updates instantaneously as you type, with zoom controls (`−`, `+`, `Fit`).
- **One-Click PDF Export** — Zero external PDF libraries or server required; generates crisp, downloadable A4 PDFs directly in the browser:
  - Single lab PDF named automatically as `<Subject>Lab_<FirstName>.pdf` (e.g., `MLLab_Subham.pdf`)
  - Combined multi-page PDF containing all labs for the selected department & semester
- **Auto-Save Locally** — Remembers your details in `localStorage` so you can generate multiple lab covers effortlessly.
- **Zero Dependencies & Offline-Ready** — Pure static HTML, CSS, and JavaScript.

---

## Project Structure

```text
├── index.html          # Main application layout & live A4 preview sheet
├── styles.css          # Cool-slate UI system, animations & exact A4 template CSS
├── app.js              # State, validation, cascading dropdowns & PDF export logic
├── custom-select.js    # Accessible animated custom dropdown component
├── pdf-generator.js    # Zero-dependency client-side PDF 1.4 generator
├── syllabus-data.js    # Complete R23 practical/lab database (11 depts × 8 sems)
├── vercel.json         # Clean URLs, caching & security headers for Vercel
└── assets/
    ├── nit-logo.jpg
    ├── nit-logo-data.js
    ├── algerian-title.ttf
    ├── calibri-addr.ttf
    └── template-fonts.js
```

---

## Run Locally

Since this is a pure static site, open `index.html` with any local HTTP server:

```bash
# Using Python
python -m http.server 8080

# Or using Node
npx serve .
```

Then visit `http://localhost:8080`.

---

## Deploy to Vercel

1. Import this repository on [vercel.com](https://vercel.com/new).
2. Set **Project Name** to `nit-frontpage`.
3. Leave **Framework Preset** as `Other`, **Build Command** blank, and **Output Directory** as `.`.
4. Click **Deploy**.

---

## Credits

Course names and paper codes are taken from the official **R23 B.Tech Curriculum & Syllabus** PDFs of Narula Institute of Technology, Agarpara, Kolkata.
