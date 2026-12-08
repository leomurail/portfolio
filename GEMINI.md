# Project Overview

This is a personal portfolio web application built with modern web technologies, featuring 3D elements and animations.

- **Framework**: Next.js 15 (App Router)
- **UI & Animations**: React 19, Framer Motion (`motion`), Three.js (`@react-three/fiber`, `@react-three/drei`)
- **Styling**: Sass (`.css`)
- **Database / ORM**: MySQL 8.0 with Prisma
- **Testing & Quality**: Vitest (`@vitest/coverage-v8`), Playwright, ESLint, TypeScript
- **Infrastructure**: Docker Compose + `develop.watch` (local), Docker Swarm + Traefik (server), GitHub Actions CI/CD + `ghcr.io`
- **Task Runner**: Task (`Taskfile.yml`)

# Building and Running

The project is managed via Docker and the `task` CLI (see `docs/technique/` for full documentation).

- **Initial Setup**: `task install` (Checks tools, installs npm dependencies, copies `.env.example` to `.env`)
- **Start Local Dev (with `develop.watch`)**: `task up`
- **Stop Containers**: `task down`
- **Logs / Shell**: `task logs -- app`, `task sh`
- **Database Schema & Seed**: `task migrate` (`prisma db push`), `task migrate:create NAME=...`, `task seed`
- **Lint & Types**: `task lint` (`npm run lint` + `tsc --noEmit`)
- **Tests**: `task test` (`task test:unit`, `task test:int`, `task test:e2e`)
- **Security Audit**: `task audit` (`./scripts/ci/audit-deps.sh`)
- **Clean / Destroy**: `task clear` or `task destroy`
- **GitHub Environments**: `task github:env ENV=development|staging|production`

Standard Next.js commands are also available via `npm run dev`, `npm run build`, and `npm run start`.

# Back-Office Architecture & Design

The administration interface is designed to be highly functional, clean, and modern, following the latest web standards.

- **UI Framework**: [Shadcn UI](https://ui.shadcn.com/) (built on top of Radix UI and Tailwind CSS). This provides accessible, unstyled components that we customize for a consistent look.
- **Iconography**: [Lucide React](https://lucide.dev/) for a crisp and modern set of icons.
- **Form Management**: [React Hook Form](https://react-hook-form.com/) combined with [Zod](https://zod.dev/) for robust client-side and server-side validation.
- **State & Data**: Next.js Server Actions for seamless data mutations and Prisma for type-safe database access.

## Design Principles

- **Minimalism**: Focus on data and actions without unnecessary visual noise.
- **Consistency**: Unified spacing, typography, and component behavior across all administrative pages.
- **Accessibility**: Leveraging Radix UI primitives to ensure the dashboard is usable by everyone.
- **Responsiveness**: Fully adaptive sidebar and data tables for management on the go.

# Development Conventions

- **Directory Structure**: Next.js App Router (`src/app/`). UI components are in `src/ui/`.
- **Database**: Schema definitions are in `prisma/schema.prisma`.
- **Assets**: 3D models (`.glb`) and images/icons (`.svg`, `.webp`) are located in the `public/` directory.
- **Code Quality**: TypeScript and ESLint are enforced.
