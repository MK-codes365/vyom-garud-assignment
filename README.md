# vyomgarud — Personal/Portfolio Next.js Site

A clean, responsive Next.js portfolio site and component library showcasing sections for hero, capabilities, highlights, about, and contact. Built with TypeScript, Tailwind CSS, and a collection of Radix-based UI primitives for accessibility and composability. Includes small AI tooling under `src/ai` (GenKit integration) for content/asset generation during development.

**Status:** WIP — ready for local development and iterative enhancements.

**Tech Stack**
- **Framework:** `Next.js` (v15)
- **Language:** `TypeScript`
- **Styling:** `Tailwind CSS` + `tailwindcss-animate`
- **UI primitives:** `@radix-ui` packages (Accordion, Dialog, Popover, Tooltip, etc.) + `lucide-react` icons
- **Forms & validation:** `react-hook-form`, `zod`, `@hookform/resolvers`
- **Charts & UI helpers:** `recharts`, `date-fns`, `embla-carousel-react`
- **Dev tooling:** `patch-package`, `dotenv`, `postcss`, `GenKit` scripts in `package.json`

Project dependencies are declared in `package.json`.

**Repository structure (important parts)**
- `src/app` : Next.js app entry (`layout.tsx`, `page.tsx`) and global styles
- `src/components` : UI components and sections (hero, about, capabilities, highlights, contact)
- `src/components/ui` : Reusable primitive UI components (button, input, dialog, toast, etc.)
- `src/ai` : GenKit/AI helpers and development scripts
- `src/hooks` : custom hooks (e.g. `use-mobile`, `use-toast`)
- `src/lib` : utilities and placeholder assets
- `public` : static assets served by Next.js

**Key NPM scripts**
- `dev` : Run Next.js in development on port 3000. (Windows `cmd.exe` helper included in script)
- `genkit:dev` : Start GenKit tooling for AI dev tasks
- `genkit:watch` : Start GenKit in watch mode
- `build` : Build for production
- `start` : Start the production server
- `lint` : Run `next lint`
- `typecheck` : Run TypeScript type checks

Example (Windows `cmd.exe`) local workflow

1. Install dependencies:

```
npm install
```

2. Run development server:

```
npm run dev
```

3. (Optional) Start GenKit dev tools:

```
npm run genkit:dev
```

4. Build for production:

```
npm run build
```

5. Start production server locally:

```
npm run start
```

Environment variables
- Store environment variables in a `.env` file at the project root. The project uses `dotenv` for local development; ensure any API keys or secrets are set before running build/deploy.

Deployment
- This is a standard Next.js app and can be deployed to Vercel, Netlify (with Next.js adapter), or any Node host that supports Next.js. For Vercel, the default configuration is typically enough — just push the repository and link the project.

Contributing
- Open a PR with focused changes. Keep components small and accessible. Add or update unit/storybook tests where appropriate.

Acknowledgements & notes
- Uses Radix UI primitives for accessible building blocks and Tailwind CSS for utility-first styling. `src/ai` contains developer tooling that may rely on GenKit — see `package.json` scripts for usage.

If you'd like, I can also:
- Add a short `CONTRIBUTING.md` and `CODE_OF_CONDUCT`.
- Create a minimal GitHub Actions workflow to run `lint` and `typecheck` on PRs.

---
Generated: November 2025

