# NorthKit Labs — Engineering & Design Standards

## Tech Stack
- Next.js (App Router) + TypeScript (strict mode)
- Tailwind CSS + Framer Motion + Lucide React

## Clean Code & Folder Architecture
- Organize code strictly into modular directories:
  - `src/app/` — App Router pages (`page.tsx`, `work/page.tsx`, `services/page.tsx`, `about/page.tsx`, `contact/page.tsx`, `sitemap.ts`, `robots.ts`)
  - `src/components/layout/` — `Navbar.tsx`, `Footer.tsx`
  - `src/components/sections/` — Home & subpage sections (`Hero.tsx`, `SelectedWork.tsx`, `Services.tsx`, `TrustStandards.tsx`, `Process.tsx`, `Faq.tsx`, `CtaBanner.tsx`)
  - `src/components/ui/` — Reusable primitives (`Button.tsx`, `Badge.tsx`, `MotionReveal.tsx`, interactive UI previews)
  - `src/data/` — Typed content files (`projects.ts`, `services.ts`, `faq.ts`) so copy is never hardcoded inside UI components
- **Code Style:** Write self-documenting, clean, readable TypeScript. Do NOT add noisy inline comments explaining obvious JSX or CSS. Keep components focused and under ~150 lines where possible.

## Brand Palette & Visual Rules
- `midnight`: `#111318` (Primary dark background & dark UI cards)
- `offwhite`: `#F5F5F2` (Light contrast sections)
- `softgreen`: `#A5D6A7` (Primary CTAs on dark backgrounds with `#111318` text, active status indicators, subtle hover borders, key metric highlights)
- `slate`: `#777F8C` (Secondary text and crisp `1px` borders at 20% opacity)
