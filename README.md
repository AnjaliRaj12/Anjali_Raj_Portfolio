<div align="center">

# Anjali Raj — Portfolio

**An animated, 3D personal portfolio for a data-focused Computer Science student.**
SQL · Python · Power BI · Excel · Growth Analytics

[![Live Demo](https://img.shields.io/badge/Live%20Demo-animatedportfolio.lovable.app-c8a96e?style=for-the-badge&logo=googlechrome&logoColor=white)](https://animatedportfolio.lovable.app/)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-000000?logo=threedotjs&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue)

<a href="https://animatedportfolio.lovable.app/"><img src="docs/screenshots/hero.jpg" alt="Portfolio hero section" width="860" /></a>

</div>

---

## About

This is the source code of my personal portfolio website. It introduces who I am, shows my skills and education, presents my two main projects, lets visitors preview and download my résumé, and makes it easy to get in touch.

I am a final-year B.Tech Computer Science student (CGPA 9.1/10, Arya College of Engineering & IT, Jaipur, graduating 2027) with a Google Data Analytics Professional Certificate. I enjoy turning data into clear business insights and building small tools that solve real problems.

**Live site:** https://animatedportfolio.lovable.app/

## Highlights

- **Animated intro:** gold particles form my name, then burst into the page. It can be skipped with a click or scroll, and it is turned off for visitors who prefer reduced motion.
- **Six interactive 3D scenes** built with React Three Fiber: a wireframe sphere (hero), a grid floor (skills), parallax planes (projects), an energy timeline, an ink-nebula résumé background and a sonar-style contact section.
- **Custom cursor** with hover states and **scroll-reveal** animations.
- **Résumé section** with an inline preview and a one-click PDF download.
- **Fully responsive** layout, dark theme with a gold accent.
- **SEO and social-share metadata** (title, description, Open Graph and Twitter tags).

## Screenshots

<table>
  <tr>
    <td align="center"><a href="docs/screenshots/projects.jpg"><img src="docs/screenshots/projects.jpg" width="420" /></a><br/><sub>Selected projects</sub></td>
    <td align="center"><a href="docs/screenshots/skills.jpg"><img src="docs/screenshots/skills.jpg" width="420" /></a><br/><sub>Skills &amp; stack</sub></td>
  </tr>
  <tr>
    <td align="center"><a href="docs/screenshots/resume.jpg"><img src="docs/screenshots/resume.jpg" width="420" /></a><br/><sub>Résumé preview &amp; download</sub></td>
    <td align="center"><a href="docs/screenshots/contact.jpg"><img src="docs/screenshots/contact.jpg" width="420" /></a><br/><sub>Contact</sub></td>
  </tr>
</table>

## Featured projects

| Project | What it is | Tech |
|---|---|---|
| [**E-Commerce Sales & Customer Analytics**](https://github.com/AnjaliRaj12/ecommerce-sales-analytics) | End-to-end analysis of 99K+ Brazilian e-commerce orders: cleaning, SQL, Python EDA and an interactive Power BI dashboard. | Excel, MySQL, Python, Pandas, Matplotlib, Power BI, DAX |
| [**SmartContext**](https://github.com/AnjaliRaj12/SmartContext-Extension) | Chrome extension that saves and restores tabs, scroll positions and text highlights, with an optional local FastAPI backend. | JavaScript, Chrome APIs (Manifest V3), Python, FastAPI |

## Tech stack

| Area | Tools |
|---|---|
| Framework | [TanStack Start](https://tanstack.com/start) and TanStack Router, React 19, TypeScript |
| Build | Vite 7 |
| Styling | Tailwind CSS 4, tw-animate-css, shadcn/ui (Radix UI primitives) |
| 3D and motion | Three.js, React Three Fiber, drei, postprocessing, Framer Motion |
| Icons and forms | Lucide, React Hook Form, Zod |
| Code quality | ESLint, Prettier |

The project was scaffolded with [Lovable](https://lovable.dev) and then customised.

## Project structure

```
.
├── public/                     # favicon
├── src/
│   ├── assets/                 # résumé PDF, résumé preview, portrait
│   ├── components/
│   │   ├── three/              # WebGL scenes (hero, skills, projects, timeline, résumé, contact)
│   │   ├── ui/                 # shadcn/ui components
│   │   ├── Intro.tsx           # particle intro animation
│   │   ├── Hero.tsx
│   │   ├── Skills.tsx
│   │   ├── Timeline.tsx        # education and certifications
│   │   ├── Projects.tsx
│   │   ├── Resume.tsx
│   │   ├── Contact.tsx
│   │   ├── Nav.tsx
│   │   └── Cursor.tsx
│   ├── routes/                 # TanStack Router routes (__root, index)
│   ├── hooks/ · lib/           # helpers
│   ├── router.tsx · server.ts · start.ts
│   └── styles.css              # theme tokens and global styles
├── docs/screenshots/           # images used in this README
├── package.json · vite.config.ts · tsconfig.json
├── eslint.config.js · .prettierrc
└── LICENSE
```

## Run locally

You need [Node.js 20+](https://nodejs.org) (or [Bun](https://bun.sh)).

```bash
git clone https://github.com/AnjaliRaj12/Anjali_Raj_Portfolio.git
cd Anjali_Raj_Portfolio

# with Bun (the lockfile in this repo is bun.lock)
bun install
bun run dev

# or with npm
npm install
npm run dev
```

Open the local address shown in the terminal (usually `http://localhost:5173`).

| Command | What it does |
|---|---|
| `bun run dev` | Start the development server |
| `bun run build` | Create a production build |
| `bun run preview` | Preview the production build |
| `bun run lint` | Check code style with ESLint |
| `bun run format` | Format code with Prettier |

## What I learned

- Structuring a multi-section React and TypeScript application with file-based routing
- Using WebGL (Three.js and React Three Fiber) with performance and accessibility in mind, including reduced-motion support
- Designing a consistent visual system with Tailwind CSS design tokens
- Presenting projects and data work in a way that is clear for non-technical readers

## Contact

- **Email:** anjali.raj.eng@gmail.com
- **LinkedIn:** [linkedin.com/in/anjali-raj-7836a92a3](https://linkedin.com/in/anjali-raj-7836a92a3)
- **GitHub:** [@AnjaliRaj12](https://github.com/AnjaliRaj12)
- **Location:** Jaipur, Rajasthan, India. Open to relocation and remote work.

## License

Code is released under the [MIT License](LICENSE). The résumé, portrait and personal content in `src/assets` are mine and are not covered by the licence. Please do not reuse them.
