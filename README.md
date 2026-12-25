# Vishal Sonavane — Portfolio Website

Zero-build, responsive, accessible personal portfolio website for **Vishal Sonavane** (Freelance Flutter Developer, Next.js & WordPress Engineer, Firebase Architect, and AI Video / Social Media Manager).

## Structure

- `index.html` — Semantic HTML5 layout covering Hero, Live Apps (Google Play & App Store), Sector Showcase + Filterable Selected Work, AI Video & Social Media section, Services & Skills Ledger, Experience/Education Timeline, Contact Form, and native `<dialog>` Case Study modal.
- `styles.css` — Custom editorial design system harmonizing with Vishal's portrait (`#F4F4EF` warm alabaster, `#2D4C3B` deep sage, `#111613` obsidian forest-ink; Space Grotesk / Archivo / JetBrains Mono).
- `app.js` — Project catalog, filter tabs with keyboard arrow support, Case Study `<dialog>` modal with focus restoration, mobile drawer, scroll progress/nav spy, copy-to-clipboard email, and validated Email/WhatsApp project inquiry flows.
- `assets/` — Studio portrait (`vishal-portrait.jpg`), downloadable resume PDF (`Vishal-Sonavane-Resume.pdf`), and bespoke showcase visuals.

## Deploying

This is a static site with zero build step. You can deploy the entire folder directly to:
- **Vercel** (`vercel` or drag-and-drop)
- **Netlify** (drag-and-drop `vishal-sonavane-portfolio`)
- **GitHub Pages** (push files to a repository and enable Pages)
- **Any WordPress / cPanel host** (`public_html/`)

## Updating Later

- Edit the `PROJECTS` array inside `app.js` to add live website URLs, screenshots, or new mobile apps.
- Drop any real AI-edited reel MP4/links or social profile handles (LinkedIn, GitHub, Instagram) into the Creative Media and Footer sections of `index.html`.
