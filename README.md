# Raiyan Chowdhury Rifath — Personal Portfolio

A production-ready React + TypeScript + Vite + Tailwind CSS developer and SEO specialist portfolio built with accessible semantic HTML, light/dark mode persistence, and modular JSON/TS content files.

## Folder Structure

```text
├── index.html                           # SEO meta tags, Open Graph, JSON-LD, Google Fonts, favicon
├── metadata.json                        # App metadata
├── package.json                         # Dependencies & scripts
├── public/
│   ├── assets/aistudio/                 # Portrait & project screenshots
│   ├── robots.txt                       # Search crawler rules
│   └── sitemap.xml                      # Sitemap template (update <loc> with your domain)
└── src/
    ├── App.tsx                          # Main layout, theme persistence, and modal state
    ├── index.css                        # Tailwind v4 setup, @custom-variant dark, typography rules
    ├── main.tsx                         # React entry point
    ├── types/portfolio.ts               # TypeScript interfaces
    ├── data/
    │   ├── projects.json                # Modular project entries (edit here to add projects)
    │   └── portfolioData.ts             # Profile, skills, SEO, auth, education, experience, certs
    └── components/
        ├── Navbar.tsx                   # Sticky 3-zone navbar + mobile drawer
        ├── HeroSection.tsx              # Hero split, portrait #1, theme toggle, 4-column metrics
        ├── AboutSection.tsx             # Bio, portrait #2, career goal, quick facts
        ├── SkillsSection.tsx            # Category filter tabs & proficiency bars
        ├── ProjectsSection.tsx          # Kindred showcase (portrait/img #3) & modular cards
        ├── SeoShowcaseSection.tsx       # Search Console metrics (img #4) & SEO/GEO/AEO switcher
        ├── AuthEngineeringSection.tsx   # Better Auth & REST API architecture (img #5)
        ├── ExperienceEducationSection.tsx # Experience, Education timeline & Certifications
        ├── ContactSection.tsx           # Validated Formspree / mailto contact form & copy email
        ├── Footer.tsx                   # Copyright, social links & back-to-top button
        ├── Modals.tsx                   # Image Lightbox, Project Detail Modal, Printable/TXT CV
        └── ResilientImage.tsx           # Lazy-loaded image with fallback UI
```

---

## Step-by-Step Customization Guide

1. **Edit Personal Info, Bio, Education & Experience**
   - Open `src/data/portfolioData.ts`.
   - Update `profileData` (name, summary, career goal, socials, metrics) and `educationData`, `experienceData`, or `certificationsData`.
2. **Add a New Project**
   - Open `src/data/projects.json` and append a new object following the existing schema (`id`, `title`, `category`, `pitch`, `problemAndRole`, `techStack`, `liveUrl`, `githubUrl`, `highlights`, `year`).
   - Optionally drop a screenshot inside `public/assets/` and set `"image": "/assets/your-screenshot.png"`.
3. **Activate Working Formspree Submissions**
   - Sign up at [formspree.io](https://formspree.io), create a new form, and paste your endpoint URL into `profileData.formspreeEndpoint` in `src/data/portfolioData.ts`. Until set, the form automatically opens the visitor's email client addressed to `iitsmeraiyanrifath@gmail.com`.
4. **Customize Colors & Fonts**
   - Fonts (`Plus Jakarta Sans`, `Manrope`, `JetBrains Mono`) are loaded in `index.html` and mapped in `src/index.css`.
   - Accent color uses `#2563EB` / `#3B82F6`; adjust those hex tokens in components if you change your brand palette.

---

## Deployment Guide

### 1. Vercel (Recommended)
1. Push this repository to GitHub (`git push origin main`).
2. Visit [vercel.com/new](https://vercel.com/new), import your repository, and keep the auto-detected **Vite** preset (`npm run build`, output directory `dist`).
3. **Custom Domain**: Go to **Project Settings → Domains**, add `yourdomain.com`, and configure the `A` record (`76.76.21.21`) or `CNAME` (`cname.vercel-dns.com`) at your DNS provider.

### 2. Netlify
1. Connect your GitHub repo at [app.netlify.com](https://app.netlify.com).
2. Set **Build command** to `npm run build` and **Publish directory** to `dist`.
3. **Custom Domain**: Open **Domain management → Add a domain** and point your DNS `CNAME` to your `.netlify.app` subdomain.

### 3. GitHub Pages
1. In `vite.config.ts`, set `base: '/your-repo-name/'` (omit if using `username.github.io`).
2. Run `npm run build` and deploy the `dist/` folder using the `gh-pages` package or a GitHub Actions workflow targeting `dist`.
3. Update `public/sitemap.xml` `<loc>` and `index.html` `og:image` with your live production URL.

---

## Improvement Checklist
- [ ] **Technical Blog / Case Studies**: Add an `/insights` section or Markdown blog posts on SEO, GEO, and Better Auth setups to attract organic recruiter and client traffic.
- [ ] **Privacy-Friendly Analytics**: Add Vercel Web Analytics, Plausible, or Google Analytics 4 to track CV downloads and outbound project clicks.
- [ ] **Dedicated PDF Resume**: Replace or supplement the instant `.txt`/Print CV modal with a hosted `/Raiyan_Chowdhury_Rifath_CV.pdf` inside `public/` for one-click PDF downloads.
- [ ] **SEO Polish**: Update `public/sitemap.xml` and add `<link rel="canonical" href="https://yourdomain.com/" />` once your final domain is live, then submit the sitemap in Google Search Console.
