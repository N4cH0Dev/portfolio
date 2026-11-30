# José Ignacio Díaz Romero — Portfolio

Bilingual (ES/EN) software engineering portfolio focused on enterprise systems (**GeneXus 18**) and **Full-Stack** custom development. Designed for two distinct audiences: technical recruiters/HR and B2B clients looking for custom software solutions.

## Stack

- **Framework:** Next.js 16 (App Router, `src/proxy.ts`, Cache Components & static prerendering)
- **Language:** TypeScript (strict mode + compile-time ES/EN message parity check)
- **Styling & Motion:** Tailwind CSS v4, OKLCH Light/Dark design tokens (React 19 native `ThemeProvider`), `motion`
- **i18n:** `next-intl` with automatic `Accept-Language` detection (`/es` for Spanish, `/en` default fallback)
- **SEO & Metadata:** Dynamic localized Open Graph images (`next/og`), custom SVG favicon, `robots.ts`, `sitemap.ts`

## Key Features

- **Dual-Audience Contact Architecture (`#contact`):**
  - **Clients (`ProjectIntake`):** Decoupled 4-step intake wizard generating structured project summaries exported to WhatsApp, Email, or Clipboard (architected with a typed adapter ready for future n8n/conversational bot integration).
  - **Recruiters (`RecruiterPanel`):** Zero-friction panel with localized resume downloads, one-click email copy, and deep-link support (`?tab=recruiters#contact`).
- **Interactive Engineering Blueprint:** Animated architecture switcher comparing Enterprise (GeneXus 18) and Full-Stack workflows.
- **AppSec Hardening:** Restrictive CSP, `Permissions-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, anti-CRLF/URL sanitization, and strict hash validation.
- **Accessibility:** Keyboard-navigable tabs and controls, instant `:focus-visible`, and full `prefers-reduced-motion` support.

## Local Development

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npm run lint
npm run build
npm run start
```
