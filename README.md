# Jailer 2: Fan Tribute Website

A cinematic, single-page fan tribute to Rajinikanth and the world of *Jailer*, built as a **learning and practice project** to explore React, scroll-based animation and responsive design.

> **Unofficial fan project.** Not affiliated with, endorsed by or connected to the filmmakers, studios or the actor. All film names, characters and images belong to their respective owners. This site is non-commercial and made for learning.

**Live demo:** https://anassk-cell.github.io/jailer-tribute/

## Features

- Cinematic dark and gold theme with a consistent design system
- Animated preloader and scroll progress bar
- Hero section with parallax fade on scroll
- Stats strip with count-up numbers triggered on scroll
- Career timeline with scroll-reveal animation (alternating layout on desktop)
- Swipeable film showcase with arrow controls and scroll-snap
- Image gallery with a keyboard-accessible lightbox
- Mobile hamburger menu, custom cursor ring (desktop only)
- Respects `prefers-reduced-motion` and uses visible focus styles

## Tech Stack

- **React** with **Vite**
- **Motion** (Framer Motion) for animation
- **lucide-react** for icons
- Plain **CSS** (no UI framework)

## Getting Started

```bash
git clone <your-repo-url>
cd jailer-project
npm install
npm run dev
```

Then open the local address shown in the terminal (usually `http://localhost:5173`).

Other commands:

```bash
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # run ESLint
```

## Project Structure

```
src/
  App.jsx      # all sections and components
  App.css      # styles
  index.css    # global reset and fonts
public/
  images/      # gallery and hero images
```

## What I Practiced

- Scroll-driven animation (`useScroll`, `useTransform`, `useInView`)
- Building a responsive layout with mobile navigation
- Component structure and data-driven sections (timeline and film lists)
- Accessibility basics: focus states, alt text, reduced motion
- Image optimization (a 3.5 MB image reduced to about 250 KB)

## Possible Improvements

- More gallery images and a fan message wall
- Tamil / English language toggle
- Split `App.jsx` into smaller components

## Disclaimer

Facts such as dates, awards and character names are included for tribute purposes. Please verify them against official sources before relying on them.

---

Made with respect and admiration by **MUHAMMAD ANAS SHAIKH**
