# The New trysoup.dev

A modern, high-clarity, ultra-responsive web frontend showcasing all of Soup's open-source AI tools and techniques. Built to help any visitor—including non-technical readers—instantly grasp what Soup does, explore every project, and verify usability.

---

## Quick Start & One-Command Build

### 1. Install Dependencies
```bash
npm install
```

### 2. Build for Production (Builds `dist` and generates `dist.zip`)
```bash
npm run build
```
This single command compiles the static assets into `dist/` and archives them into `dist.zip` with `index.html` at the archive root.

### 3. Run Locally with Zero Rewrites (Simulating Judging Server)
```bash
npx serve dist -l 8000
# or with python:
cd dist && python3 -m http.server 8000
```
Open:
- `http://127.0.0.1:8000/` (Home page)
- `http://127.0.0.1:8000/#/projects/soup-cli` (Project detail view)

---

## Submission Notes (Under 300 Words)

**Who we designed for:**
We designed for two distinct audiences: non-technical evaluators who need to understand Soup’s value proposition in under 10 seconds, and developers/ML engineers evaluating whether a tool is ready for production today.

**Main decisions:**
1. **Dynamic data loading:** The application has zero hardcoded project or company text. All content is fetched dynamically from relative `./site.json`, ensuring complete compatibility with hidden evaluation datasets.
2. **Immediate usability clarity:** We elevated project status and "usable today" indicators into prominent badges on every card and detail view, immediately distinguishing released tools from beta and in-development initiatives.
3. **Strict security & offline compliance:** Data is rendered strictly as plain text (eliminating XSS and template injection). Links are validated against safe protocols (`http`, `https`, `mailto`), rendering malicious schemes like `javascript:` inert. Fonts, icons, and stylesheets are 100% bundled locally with zero external network requests.
4. **Awkward data resilience:** Built robust fallbacks for null/missing fields, unbroken character sequences, broken images, and non-existent parent references so the UI remains pristine regardless of awkward input.
5. **Lightweight performance:** Zero heavy UI frameworks. Tailored with Vite, React, and Tailwind CSS, keeping the initial uncompressed bundle to ~305 KB (well below the 1500 KB limit).

**What we would change next:**
- Add an interactive benchmark comparison matrix for hardware requirements (VRAM vs model size).
- Add an interactive terminal playground simulation showing `soup.yaml` configurations.

**AI tools usage:**
AI assistance was utilized for initial project scaffolding, edge-case vulnerability auditing against `site.stress.json`, and drafting responsive Tailwind layout constraints. All logic, sanitization, and architectural decisions were reviewed and verified.

---

## Architecture & Gate Compliance Summary

| Requirement | Implementation | Status |
| :--- | :--- | :--- |
| **Data Source** | Relative `fetch("./site.json")` | Passed |
| **Routing** | Hash-based `/#/projects/<id>` | Passed |
| **External Requests** | 0 requests outside `127.0.0.1` | Passed |
| **Sanitization** | Plain text rendering; strict URL protocol allowlist | Passed |
| **Size Limit** | `dist.zip` is ~96 KB (limit: 15 MB); Initial load ~306 KB (limit: 1500 KB) | Passed |
| **Responsiveness** | Fluid grid; verified across 360px, 768px, 1440px | Passed |
| **Extras** | Search, status/category filter, dark mode, copy commands, keyboard focus | Included |
