# TaxSafar Redesign Project

A modern, multi-page React application redesign for TaxSafar. Built to demonstrate high-performance UI/UX principles, modern architecture, and a highly professional "minimalist tech" aesthetic suitable for a premier financial and compliance firm.

## Features

- **Multi-Page Architecture**: Fully implemented client-side routing via `react-router-dom` across four distinct pages (Home, About, Services, Contact).
- **Modern Typography**: Integrated high-legibility geometric fonts (`Outfit` for headings, `Plus Jakarta Sans` for rigorous body text and numbers).
- **Minimalist Aesthetic**: Transitioned from a dated visual structure to a highly refined, pure-white and solid-blue design system, avoiding convoluted glassmorphism and confusing shadows for maximum speed and accessibility.
- **Responsive Layout**: Fluid grid systems and flexible containers ensuring pixel-perfect display across mobile, tablet, and ultra-wide desktops.
- **Component-Driven**: Clean mapping of UI widgets (Hero blocks, Stats counters, detailed grid maps) prioritizing maintainability.

## Technology Stack

- **React 18**
- **Vite**
- **Tailwind CSS v4**
- **React Router DOM**
- **Lucide React** (Icons)

## Getting Started

### Prerequisites
Make sure you have Node.js installed on your machine.

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. View the application locally on your browser (typically mapped to `http://localhost:5173/`).

## Project Structure

```text
src/
├── components/          # Reusable UI Blocks (Navbar, Hero, Footer, Services cards)
├── pages/               # Top-level Routing Targets (Home, About, Services, Contact)
├── App.jsx              # Main Router and Global Layout Wrapper
├── main.jsx             # React DOM injection and strict modes
└── index.css            # Tailwind directive configuration and base typographic scoping
```
