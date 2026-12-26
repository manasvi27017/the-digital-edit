# The Digital Edit — AI & Technology Blog Details Page

> **Exploring Tomorrow, Today.**

A responsive, editorial-grade single Blog Details Page built with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **Core PHP** as a Web Developer Intern assignment. No frontend frameworks, CSS libraries, or database are used.

---

## Project Overview

**The Digital Edit** presents the feature long-read article:

> *"How Artificial Intelligence Is Transforming Our Everyday Lives"*

The layout draws inspiration from modern technology magazines—pairing editorial serif typography (`Playfair Display`) with crisp sans-serif UI text (`Inter`), a warm off-white reading canvas (`#F8F8F5`), generous whitespace, structured long-form journalism, and locally hosted visual assets.

---

## Features Implemented

- **Editorial Header & Sticky Navigation**: Brand SVG emblem, section anchor links, accessible live search drawer, subscribe CTA, and animated mobile hamburger menu.
- **Article Hero & Meta Bar**: Category badge, feature label, balanced editorial headline, standfirst, author avatar and byline, publication date (`December 26, 2026`), reading time, and social sharing controls.
- **Featured Cover & Inline Editorial Photography**: High-resolution local images stored in `assets/images/` with descriptive alt text, responsive aspect ratios, lazy loading below the fold, and editorial captions.
- **10 Structured Content Sections**: Introduction (with drop cap), What Is Artificial Intelligence (with layered conceptual callout), AI in Everyday Life, Healthcare (with clinical oversight callout), Education & Learning (with pull quote), Future of Work (with durable skills list), Benefits & Challenges (two-column comparison), Responsible AI Guide, Future Outlook, and Conclusion (with closing quote).
- **Interactive Table of Contents**: Sticky desktop sidebar with numbered sections, smooth scrolling, and active-section tracking via `IntersectionObserver`. Automatically switches to a collapsible accordion on tablet and mobile viewports.
- **Reading Progress Indicator**: Fixed top hairline bar that tracks article scroll progress smoothly.
- **Social Sharing Suite**: Functional WhatsApp, LinkedIn, and Facebook share links, clipboard Copy Link with visual/toast feedback, and progressive Web Share API support.
- **Live On-Page Search**: Filters article sections and related article previews in real time, jumping directly to the selected heading or preview card.
- **Related Articles ("Continue Exploring")**: Four responsive preview cards populated from a PHP array, each opening an accessible editorial preview modal.
- **Newsletter Subscription UI**: Accessible email input with client-side validation and clear status feedback (frontend-only demonstration).
- **SEO & Accessibility**: Semantic HTML5, skip link, keyboard-accessible controls, visible focus states, Open Graph and Twitter Card metadata, custom SVG favicon, and `prefers-reduced-motion` support.
- **Back-to-Top Controls**: Both a floating button on scroll and a footer back-to-top trigger.

---

## Technologies Used

- **HTML5** (semantic markup & accessibility attributes)
- **CSS3** (custom properties, CSS Grid, Flexbox, responsive media queries)
- **Vanilla JavaScript (ES6+)** (no external libraries)
- **Core PHP 8+** (reusable `header.php` & `footer.php` components, structured content arrays, output escaping)
- **Google Fonts** (`Playfair Display` and `Inter`, with local serif/sans fallbacks)

---

## Project Folder Structure

```text
blog-details/
├── index.php
├── includes/
│   ├── header.php
│   └── footer.php
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       ├── ai-cover.jpg
│       ├── ai-everyday.jpg
│       ├── ai-healthcare.jpg
│       ├── ai-education.jpg
│       ├── ai-workplace.jpg
│       ├── related-ai-tools.jpg
│       ├── related-machine-learning.jpg
│       ├── related-education.jpg
│       └── related-creativity.jpg
├── favicon.svg
└── README.md
```

---

## Prerequisites

- [XAMPP](https://www.apachefriends.org/) installed locally with **Apache** and **PHP 8.0+**.
- A modern web browser (Chrome, Edge, Firefox, or Safari).

---

## Local Setup Instructions (XAMPP)

1. Confirm the project directory is placed at:
   ```text
   C:\xampp\htdocs\blog-details\
   ```
2. Open the **XAMPP Control Panel**.
3. Click **Start** next to **Apache** (MySQL is not required because no database is used).
4. Open your browser and navigate to:
   ```text
   http://localhost/blog-details/
   ```

---

## Functional Limitations

- **Single-page scope**: This assignment intentionally implements one complete Blog Details Page. Navigation items jump smoothly to relevant sections on the page, and the four Related Articles open an interactive preview modal rather than separate PHP pages.
- **Frontend-only newsletter**: Newsletter subscription performs client-side validation and confirmation feedback only. Submitted emails are **not** stored in a database or transmitted to an email service.
- **External fonts & sharing**: Google Fonts and external social share endpoints require an active internet connection; fallback fonts and local layout work fully offline.

---

## Project Purpose

Built as a Web Developer Intern assignment to demonstrate clean Core PHP templating, responsive editorial UI/UX craftsmanship, modern CSS architecture, vanilla JavaScript interactivity, accessibility awareness, and end-to-end QA testing.
