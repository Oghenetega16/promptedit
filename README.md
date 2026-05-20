# PromptEdit Landing Page

A premium, high-performance SaaS landing page for the PromptEdit AI marketplace. Built to showcase next-generation generative models and assets with a frictionless, cinematic user interface.

## 🚀 Tech Stack

* **Framework:** Next.js (App Router)
* **Library:** React
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **Icons:** Raw SVG implementations (Zero external dependencies for core icons)

## ✨ Core Features & Architecture

This project prioritizes high-performance UI and advanced architectural patterns, moving beyond rigid layouts to create a highly interactive, native-feeling experience.

* **Intelligent Video Lazy Loading:** The `AIToolsShowcase` utilizes `IntersectionObserver` to only mount and play HTML5 videos when they enter the viewport, drastically reducing initial load time and memory consumption.
* **Advanced CSS State Management:** Features like the expanding `Testimonials` accordion and smooth `FAQ` dropdowns are achieved using modern CSS Grid (`grid-rows-[1fr]`) and Tailwind's `group-hover` utilities, entirely avoiding heavy JavaScript animation libraries.
* **Premium Visual Aesthetics:** Implementation of spatial computing UI concepts, extensive use of glassmorphism (`backdrop-blur-xl`, semi-transparent borders), and targeted "dark mode breakouts" to create rhythm and pattern interrupts as the user scrolls.
* **Native-Feeling Micro-Interactions:** Custom hooks and tailored transitions (e.g., crossfading image carousels, easing curves on expanding cards) bridge the gap between web and native application feel.

## 🧩 Component Library

* `Navbar`: Fixed, glassmorphism pill navigation with animated mobile hamburger and nested dropdowns.
* `HeroSection`: High-conversion entry point with ambient background glows.
* `ToolMarquee`: Infinite auto-scrolling logo banner.
* `AssetCarousel`: Self-managed, auto-crossfading image galleries.
* `AIToolsShowcase`: Staggered masonry grid with video-on-scroll functionality.
* `Pricing`: Contrasting light/dark tier cards.
* `Testimonials`: Horizontally expanding accordion cards with delayed text reveals.
* `FAQ`: Interactive, single-open accordion list.
* `FooterCTA` & `Footer`: Immersive dark-theme conclusion with raw SVG social integrations.

## 💻 Getting Started

First, install the dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install