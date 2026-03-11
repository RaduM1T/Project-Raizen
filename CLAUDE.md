# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server (Vite HMR)
npm run build     # Type-check with tsc then build for production
npm run lint      # Run ESLint
npm run preview   # Preview production build locally
```

No test runner is configured yet.

## Tech Stack

- **React 19** with TypeScript, bootstrapped via Vite
- **Tailwind CSS v4** (via `@tailwindcss/vite` plugin — no `tailwind.config.js`, configuration is CSS-based)
- **Radix UI** primitives: Avatar, Dialog, DropdownMenu, Popover, ScrollArea, Select, Separator, Slot, Tabs, Tooltip
- **Zustand** for state management, **Immer** for immutable state updates
- **React Router v7** (`react-router-dom`) for routing
- **shadcn/ui** conventions: `clsx` + `tailwind-merge` + `class-variance-authority` for composing class names

## Architecture

The project is currently at its initial scaffold stage (default Vite template in `src/App.tsx`). The installed dependencies indicate the intended architecture:

- Component library built on Radix UI primitives styled with Tailwind
- Global state managed through Zustand stores (likely with Immer middleware for complex state)
- Client-side routing via React Router
- `cn()` utility pattern (clsx + tailwind-merge) for conditional class composition
