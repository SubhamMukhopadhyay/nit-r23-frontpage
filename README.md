<div align="center">

<img src="assets/nit-logo.jpg" alt="Narula Institute of Technology" width="76" />

# NiT Front Page

**Exact A4 lab cover sheet generator for Narula Institute of Technology (B.Tech &middot; R23)**

Generate print-ready laboratory cover page PDFs directly in the browser — covering all **11 departments**, **8 semesters**, and **437 practical courses** with zero server uploads and zero external PDF dependencies.

<br />

[![Live App](https://img.shields.io/badge/Live_App-nit--frontpage.vercel.app-2557A7?style=flat-square&logo=vercel&logoColor=white)](https://nit-frontpage.vercel.app)
[![Regulation](https://img.shields.io/badge/Regulation-R23_B.Tech-475569?style=flat-square)](#syllabus-coverage)
[![Coverage](https://img.shields.io/badge/Courses-437_Labs_(11_Depts_%C3%97_8_Sems)-475569?style=flat-square)](#syllabus-coverage)
[![Stack](https://img.shields.io/badge/Stack-HTML_%C2%B7_CSS_%C2%B7_Vanilla_JS-1E293B?style=flat-square)](#architecture)

<br />

[Open Live App](https://nit-frontpage.vercel.app) &nbsp;&middot;&nbsp;
[Overview](#overview) &nbsp;&middot;&nbsp;
[Syllabus Coverage](#syllabus-coverage) &nbsp;&middot;&nbsp;
[Architecture](#architecture) &nbsp;&middot;&nbsp;
[Local Setup](#local-setup) &nbsp;&middot;&nbsp;
[Deployment](#deployment)

</div>

---

<p align="center">
  <img src="docs/preview.png" alt="NiT Front Page — Live Application Preview" width="100%" />
</p>

<p align="center">
  <sub>Split-pane workspace with live A4 preview, animated cascading selectors, and exact template geometry (595.56 pt &times; 842.04 pt).</sub>
</p>

---

## Overview

A focused, client-side utility built to replace manual Word editing for Narula Institute of Technology laboratory submissions. Select your department, semester, and subject — type your details once — and export an exact A4 cover sheet that matches the official printed template.

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Template-Exact Output</strong><br />
      Reproduces the official NiT A4 geometry, corner triangle, blue frame, divider rule, logo, embedded <code>Algerian</code> college title, <code>Calibri Light</code> address line, and aligned student details block.
    </td>
    <td width="50%" valign="top">
      <strong>Complete R23 Coverage</strong><br />
      Verified course titles and exact paper codes across all 9 core Engineering streams and 2 Specialisations, spanning Semesters 1 through 8 (88 semesters total).
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Zero-Dependency PDF Engine</strong><br />
      Built-in PDF 1.4 binary writer runs entirely in the browser. Embeds lossless JPEG logo and subsetted TrueType fonts directly without external libraries or backend calls.
    </td>
    <td width="50%" valign="top">
      <strong>Batch &amp; Single Export</strong><br />
      Download a single subject cover page or combine every lab course for the selected department and semester into one multi-page A4 PDF in a single click.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Cascading Animated Controls</strong><br />
      Accessible custom dropdowns with keyboard navigation, monospace paper code chips, grouped departments, automatic viewport flip, and smooth live-sheet transitions.
    </td>
    <td width="50%" valign="top">
      <strong>Private &amp; Local-First</strong><br />
      Student details persist only in browser <code>localStorage</code>. Nothing is sent to a server, database, or analytics service.
    </td>
  </tr>
</table>

---

## File Naming Convention

Exported PDFs are named automatically from the selected course and the student's first name (editable before download):

| Export Mode | Pattern | Example |
| :--- | :--- | :--- |
| **Single Lab PDF** | `<SubjectSlug>_<FirstName>.pdf` | `MLLab_Subham.pdf` |
| **All Semester Labs** | `All<Sem>Sem_<Dept>_<FirstName>.pdf` | `All6thSem_CST_Subham.pdf` |

---

## Syllabus Coverage

All practical/lab course names and exact paper codes were extracted from the official **R23 B.Tech Curriculum & Syllabus** PDFs.

### Engineering

| Department | Code | S1 | S2 | S3 | S4 | S5 | S6 | S7 | S8 | Total |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Computer Science &amp; Engineering | `CSE` | 4 | 5 | 4 | 5 | 4 | 3 | 5 | 5 | **35** |
| Electronics &amp; Communication Engineering | `ECE` | 5 | 4 | 4 | 3 | 9 | 9 | 3 | 2 | **39** |
| Information Technology | `IT` | 5 | 4 | 5 | 6 | 8 | 7 | 10 | 2 | **47** |
| Electrical Engineering | `EE` | 5 | 4 | 5 | 5 | 8 | 6 | 6 | 5 | **44** |
| Civil Engineering | `CE` | 5 | 4 | 5 | 6 | 4 | 4 | 4 | 2 | **34** |
| Mechanical Engineering | `ME` | 5 | 4 | 4 | 4 | 11 | 8 | 7 | 2 | **45** |
| Electronics &amp; Computer Science | `ECS` | 4 | 4 | 5 | 6 | 5 | 5 | 10 | 2 | **41** |
| Computer Science &amp; Technology | `CST` | 4 | 5 | 4 | 5 | 4 | 3 | 5 | 5 | **35** |
| Computer Science &amp; Business Systems | `CSBS` | 3 | 3 | 4 | 4 | 7 | 6 | 9 | 9 | **45** |

### Specialisations

| Department | Code | S1 | S2 | S3 | S4 | S5 | S6 | S7 | S8 | Total |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Computer Science &amp; Engineering (AI &amp; ML) | `AIML` | 4 | 5 | 4 | 5 | 4 | 3 | 5 | 5 | **35** |
| Data Science | `DS` | 4 | 5 | 4 | 4 | 4 | 3 | 11 | 2 | **37** |

> **Total verified entries:** **11 departments &times; 8 semesters = 88 semesters &middot; 437 courses**

---

## Architecture

Everything executes locally inside the browser with no build step, bundler, or runtime dependencies.

```mermaid
flowchart LR
    A["syllabus-data.js<br/>(437 R23 courses)"] --> B["app.js<br/>(State &amp; validation)"]
    C["custom-select.js<br/>(Animated dropdowns)"] <--> B
    B --> D["Live A4 Preview<br/>(index.html + styles.css)"]
    B --> E["pdf-generator.js<br/>(PDF 1.4 writer)"]
    F["assets/<br/>(Logo &amp; TTF subsets)"] --> E
    E --> G["Downloadable<br/>A4 PDF"]
```

### Repository Structure

```text
nit-r23-frontpage/
├── index.html            # Split-pane workspace & exact A4 preview markup
├── styles.css            # Design tokens, custom control styles, motion & A4 geometry
├── app.js                # Cascading selectors, validation, localStorage & export flow
├── custom-select.js      # Accessible animated dropdown component with keyboard support
├── pdf-generator.js      # Zero-dependency client-side PDF 1.4 binary generator
├── syllabus-data.js      # Verified R23 practical/lab database (11 depts × 8 sems)
├── vercel.json           # Clean URLs, immutable asset caching & security headers
├── .vercelignore         # Excludes documentation & local helper scripts from deploys
├── docs/
│   └── preview.png       # Application screenshot for README
└── assets/
    ├── nit-logo.jpg      # Cleaned Narula Institute of Technology emblem (325×325)
    ├── nit-logo-data.js  # Base64 JPEG wrapper for client-side PDF embedding
    ├── algerian-title.ttf
    ├── calibri-addr.ttf
    └── template-fonts.js # Embedded TrueType subsets & glyph width tables
```

---

## Local Setup

No package manager or build toolchain is required. Serve the repository root over any static HTTP server:

```bash
git clone https://github.com/SubhamMukhopadhyay/nit-r23-frontpage.git
cd nit-r23-frontpage

# Using Python
python -m http.server 8080

# Or using Node
npx serve .
```

Open `http://localhost:8080` in your browser.

---

## Deployment

Deployed directly from `main` to Vercel with zero build configuration:

| Setting | Value |
| :--- | :--- |
| **Framework Preset** | `Other` (Static) |
| **Build Command** | *(leave blank)* |
| **Output Directory** | `.` |
| **Production URL** | [`https://nit-frontpage.vercel.app`](https://nit-frontpage.vercel.app) |

---

## Privacy & Credits

- **Privacy:** All input values and PDF generation happen strictly in your browser. No student data is transmitted or stored externally.
- **Syllabus Source:** Official R23 B.Tech Curriculum &amp; Syllabus PDFs — **Narula Institute of Technology**, Agarpara, Kolkata.
- **Keyboard Shortcut:** Press `Ctrl + S` (`Cmd + S` on macOS) to validate and download the current cover page instantly.

<div align="center">
  <br />
  <sub>Built for Narula Institute of Technology students &middot; B.Tech R23</sub>
</div>
