# Professor Academic Portfolio Website

A modern, responsive, multi-page academic portfolio website built with **HTML5, CSS3, JavaScript, and Bootstrap 5**, featuring a refined **Black + Pink + White** visual identity. Designed as a client-ready demonstration profile (**Dr. Ananya Sharma**, Department of Computer Engineering) that can be customized in minutes for any faculty member.

---

## Project Structure

```text
professor-portfolio/
│
├── index.html          # Home page (Hero, Counters, Highlights, CTA)
├── about.html          # Detailed Biography, Qualifications & Philosophy
├── journey.html        # Vertical Academic & Career Timeline
├── research.html       # Filterable & Searchable Publications + Details Modal
├── achievements.html   # Filterable Awards, Honors & Milestones
├── teaching.html       # Pedagogy, UG/PG Courses, FDPs & Mentoring
├── gallery.html        # Responsive Event Gallery + Interactive Lightbox
├── contact.html        # Validated Contact Form & Configurable Google Map
│
├── css/
│   └── style.css       # Custom Black + Pink + White Design System
│
├── js/
│   └── script.js       # Counters, Scroll Reveal, Filters, Lightbox & Validation
│
├── images/             # Local optimized portfolio photography
│
└── README.md           # Documentation & Deployment Guide
```

---

## Color Palette

- **Deep Black:** `#101014`
- **Charcoal Black:** `#191820`
- **Soft Black:** `#25212B`
- **Hot Pink:** `#F72585`
- **Rose Pink:** `#FF5C9A`
- **Light Pink:** `#FFB6D0`
- **Pale Pink:** `#FFF0F5`
- **Pure White:** `#FFFFFF`
- **Soft White:** `#F8F7FA`
- **Muted Grey:** `#A7A3AE`

---

## Running Locally (VS Code Live Server)

1. Open the `professor-portfolio/` folder in **VS Code**.
2. Install the **Live Server** extension (by Ritwick Dey) if not already installed.
3. Right-click `index.html` and select **Open with Live Server**.
4. Browse all 8 pages smoothly with zero build steps required.

---

## Customizing Content

- **Professor Identity & Bio:** Update the name, designation, department, email, and biography in the HTML files (`index.html`, `about.html`, `contact.html`, and footer blocks).
- **Photographs:** Replace files inside `images/` keeping the same filenames, or update the `src` attributes.
- **Publications (`research.html`):** Edit `.research-item` cards and their `data-*` attributes (`data-title`, `data-venue`, `data-authors`, `data-doi`, `data-abstract`, `data-bibtex`) to update both the cards and the Read More modal.
- **Live Contact Form (`contact.html`):** Add your Formspree or Web3Forms endpoint to the `data-endpoint="..."` attribute on `<form id="contactForm">`. Without an endpoint, the form validates inputs honestly and offers a `mailto:` draft fallback rather than showing a fake success message.
- **Google Map (`contact.html`):** Update the `src` query parameter in the `<iframe>` to match your college's exact location.

---

## Deploying to GitHub & Vercel

### 1. Push to GitHub
```bash
cd professor-portfolio
git init
git add .
git commit -m "Initial commit: Multi-page professor portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/professor-portfolio.git
git push -u origin main
```

### 2. Deploy on Vercel
1. Sign in to [Vercel](https://vercel.com/) and click **Add New Project**.
2. Import your `professor-portfolio` GitHub repository.
3. Leave **Framework Preset** as **Other** and **Root Directory** as `./` (no build command needed).
4. Click **Deploy**. Your multi-page static site will be live within seconds.

---

## Credit

Designed by [Incubation Center DYP](https://dypcoeiincubationcentre.com/)
