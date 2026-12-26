# Yash Mantri — Personal Portfolio

A modern, cinematic dark-and-red themed personal portfolio built with **React**, **Vite**, and **Tailwind CSS**, showcasing my projects, technical skills, certifications, and interactive resume.

> Developed and finalized as part of the **CodeAlpha Frontend Development Internship (Task 3)**.

---

## Features

- **Cinematic Hero Section** with interactive reel playback, floating social links, and quick actions.
- **About & Process Sections** with scroll-driven animations (AOS & Framer Motion) and custom SVG dividers.
- **Technical & Soft Skills** organized by category with animated proficiency bars.
- **Featured Projects Showcase** with project previews, tech stack tags, and conditional GitHub/Live Demo links.
- **Certifications Grid** highlighting verified industry certifications.
- **Interactive A4 Resume View** with one-click print/PDF export and downloadable PDF resume.
- **Contact Section** with EmailJS integration and automatic `mailto:` fallback.
- **Responsive Design** across mobile, tablet, and desktop viewports.

---

## Technologies Used

- **Frontend:** React 19, Vite 8, Tailwind CSS v4
- **Animations:** Framer Motion, AOS (Animate On Scroll)
- **Contact Form:** `@emailjs/browser`
- **Linting:** ESLint 10

---

## Project Structure

```text
Portfolio-main/
├── public/
│   ├── Yash_Mantri_Resume.pdf
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   │   ├── about/
│   │   ├── hero video/
│   │   └── projects/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Certificates.jsx
│   │   ├── Contact.jsx
│   │   ├── ContentCreator.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Internships.jsx
│   │   ├── Leadership.jsx
│   │   ├── Navbar.jsx
│   │   ├── Preloader.jsx
│   │   ├── Projects.jsx
│   │   ├── Resume.jsx
│   │   ├── Services.jsx
│   │   ├── SoftSkills.jsx
│   │   └── TechnicalSkills.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Installation

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd Portfolio-main
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

---

## Running Locally

Start the Vite development server:
```bash
npm run dev
```
Open the local URL printed in your terminal (by default `http://localhost:5173`).

### Optional: EmailJS Environment Variables

To enable direct form submissions via EmailJS instead of the `mailto:` fallback, create a `.env` file in `Portfolio-main/`:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## Production Build

Run linting and generate the optimized production bundle in `dist/`:
```bash
npm run lint
npm run build
```

Preview the production build locally:
```bash
npm run preview
```

---

## Deployment

### Option 1: Netlify
1. Push your code to GitHub.
2. Connect the repository in [Netlify](https://app.netlify.com/).
3. Set **Base directory** to `Portfolio-main` (if `Portfolio-main` is a subfolder), **Build command** to `npm run build`, and **Publish directory** to `dist`.
4. Add any `VITE_EMAILJS_*` environment variables if configured, then deploy.

### Option 2: GitHub Pages
1. In `vite.config.js`, set `base: '/<repo-name>/'` (or `'/'` for a user/org site).
2. Run `npm run build`.
3. Deploy the `dist/` folder to the `gh-pages` branch (for example using `gh-pages` or GitHub Actions).

---

## Screenshots

| Hero Section | Projects & Certifications |
| --- | --- |
| ![Hero Section Placeholder](https://via.placeholder.com/600x340/0a0a0a/ff2a2a?text=Hero+Section+Screenshot) | ![Projects Section Placeholder](https://via.placeholder.com/600x340/0a0a0a/ff2a2a?text=Projects+%26+Certifications) |

| Interactive Resume | Contact Section |
| --- | --- |
| ![Resume View Placeholder](https://via.placeholder.com/600x340/0a0a0a/ff2a2a?text=Interactive+Resume+View) | ![Contact Section Placeholder](https://via.placeholder.com/600x340/ff2a2a/ffffff?text=Contact+Section) |
