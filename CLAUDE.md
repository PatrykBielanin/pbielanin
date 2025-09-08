# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Vue 3 personal portfolio website built with Vite, showcasing experience, projects, and contact information. The project uses modern Vue 3 Composition API with `<script setup>` syntax and a single-file component architecture.

## Common Development Commands

```bash
# Development
npm install       # Install dependencies
npm run dev       # Start development server with hot reload
npm run build     # Build for production
npm run preview   # Preview production build locally
npm run format    # Format code with Prettier
```

## Project Structure

The main application is located in the root directory:

- `src/App.vue` - Main application component with layout structure
- `src/main.js` - Application entry point with Pinia store setup
- `src/stores/page.js` - Centralized data store containing experiences, projects, and contact info
- `src/components/` - Vue components organized by feature:
  - `base/` - Reusable base components (buttons, cards, badges, etc.)
  - `experience/` - Experience/work history components
  - `project/` - Project showcase components
  - `contact/` - Contact information components
- `src/styles/main.scss` - Global SCSS styles

## Tech Stack & Configuration

- **Vue 3** with Composition API and `<script setup>` syntax
- **Vite** for build tooling and development server
- **Pinia** for state management
- **Tailwind CSS** for styling with custom color scheme
- **SCSS** for additional styling capabilities
- **Lucide Vue Next** and **Simple Icons** for iconography

## Key Configuration Files

- `vite.config.js` - Vite configuration with path aliases and PostCSS setup
- `tailwind.config.js` - Custom color palette and content paths
- `jsconfig.json` - Path mapping for `@/` alias to `src/`

## Path Aliases

The project uses these configured aliases:
- `@/` → `src/`
- `@components/` → `src/components/`
- `@styles/` → `src/styles/`

## Data Management

All content (experiences, projects, contact info) is centrally managed in `src/stores/page.js` using Pinia. This makes it easy to update portfolio content in a single location.

## Custom Color Scheme

The project uses a dark theme with custom Tailwind colors defined in `tailwind.config.js`:
- Primary: `#7DD3FC` (light blue)
- Secondary variants for dark theme backgrounds
- Aqua color variants for depth