# Aman Graphics — Professional Graphic Designer Portfolio

A creative agency-inspired portfolio website built for a Senior Graphic Designer & Brand Identity Specialist. Engineered with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, featuring a 100% static architecture (`output: 'export'`) deployable to GitHub Pages, Netlify, or Vercel without server runtime requirements.

---

## 🌟 Key Features

- **Static Site Generation (SSG)**: Configured with `output: 'export'` and `trailingSlash: true`. Every page and project case study is pre-rendered at build time into pure static HTML/CSS/JS in the `out/` directory.
- **Brand Palette & Editorial Typography**: Modern minimalist agency aesthetic featuring `#111111` (Obsidian), `#F5F5F0` (Editorial Cream), and `#FF5A36` (Electric Accent Orange) with Inter & Space Grotesk typography.
- **Home Page**:
  - Hero section with availability badge (`🟢 Available for work`) and CTA buttons.
  - Featured projects showcase with interactive hover reveals.
  - Designer biography & experience statistics.
  - 9 Specialized graphic design services.
  - Industry toolkit proficiency meters (Photoshop, Illustrator, InDesign, Figma, Canva, CorelDRAW, After Effects).
  - Client testimonial endorsement cards.
  - Static-compatible contact form with Formspree and direct email client fallback.
- **Portfolio Gallery (`/portfolio`)**:
  - Category filters: *All, Branding, Logo Design, Social Media, Posters, Print Design, Packaging, T-shirt Design*.
  - Instant live keyword search filter.
  - Smooth layout animation with Framer Motion.
- **Static Project Case Studies (`/portfolio/[slug]`)**:
  - Pre-rendered via `generateStaticParams()`.
  - Comprehensive case study breakdown: Client, Timeline, Role, Overview, Objectives, Step-by-Step Creative Process, Software Used, Key Deliverables, Results, and Lightbox image zoom modal.
  - Seamless Next / Previous project navigation.
- **About Page (`/about`)**:
  - Full designer narrative, design philosophy principles, work experience history, education credentials, and static downloadable CV (`public/cv/designer-cv.pdf`).
- **Services Page (`/services`)**:
  - In-depth capability breakdown across all 9 design disciplines, 4-phase creative methodology, and client FAQ accordion.
- **Contact Page (`/contact`)**:
  - One-click WhatsApp chat link, direct email, studio location, working hours, and static inquiry form.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS & Autoprefixer
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Data Source**: Local static TypeScript files (`src/data/projects.ts`, `src/data/profile.ts`, `src/data/services.ts`)

---

## 📁 Project Structure

```text
amangraphics/
├── AG-final-portfolio-1/          # Original design slide assets
├── AMANU-port-folio1/             # Original design slide assets
├── public/
│   ├── AG-final-portfolio-1/      # Portfolio slide images served directly
│   ├── AMANU-port-folio1/         # Portfolio slide images served directly
│   └── cv/
│       └── designer-cv.pdf
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── page.tsx
│   │   ├── not-found.tsx
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── services/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   └── portfolio/
│   │       ├── page.tsx
│   │       ├── PortfolioClient.tsx
│   │       └── [slug]/
│   │           ├── page.tsx
│   │           └── ProjectDetailClient.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── portfolio/
│   │   │   └── ProjectCard.tsx
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── FeaturedProjectsSection.tsx
│   │   │   ├── AboutPreviewSection.tsx
│   │   │   ├── ServicesSection.tsx
│   │   │   ├── SkillsToolsSection.tsx
│   │   │   ├── TestimonialsSection.tsx
│   │   │   └── ContactSection.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── DynamicIcon.tsx
│   │       ├── LightboxModal.tsx
│   │       └── SectionHeading.tsx
│   ├── data/
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── services.ts
│   ├── lib/
│   │   └── utils.ts
│   └── types/
│       └── index.ts
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### 1. Development Server
Run the local dev server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the site.

### 2. Static Build & Export
Generate the static production build:
```bash
npm run build
```
This generates the standalone static distribution in the `out/` directory.

---

## 🌐 Deployment Instructions

### Vercel
1. Push this repository to GitHub or GitLab.
2. Import the project into Vercel.
3. Framework Preset: **Next.js** (Build command: `npm run build`, Output Directory: `out` or automatic).

### Netlify
1. Connect repository to Netlify.
2. Build command: `npm run build`
3. Publish directory: `out`

### GitHub Pages
1. In `next.config.mjs`, if hosting at `username.github.io/repo-name`, add `basePath: '/repo-name'`.
2. Configure GitHub Actions to deploy the `out/` folder to GitHub Pages.

---

## ✏️ Customizing Content

- **Update Projects**: Edit `src/data/projects.ts` to add, edit, or remove project case studies.
- **Update Profile & Contact**: Edit `src/data/profile.ts` to update your biography, contact phone/email, WhatsApp number, Formspree endpoint, and social handles.
- **Update Services**: Edit `src/data/services.ts` to adjust offerings, deliverables, or process phases.
