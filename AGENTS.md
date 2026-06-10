<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Implementation Rules

## UI Library

- Use only one UI library for this project: `shadcn/ui`
- Do not mix multiple UI libraries for the same interface layer
- Prefer `shadcn/ui` primitives and patterns before creating custom interactive UI
- If a needed pattern does not exist in `shadcn/ui`, build it in a way that matches the same visual and structural system

## Component Strategy

- Build the landing page with reusable components
- Prefer shared section-level and content-level components over repeated inline markup
- Reuse the same component for repeated patterns such as:
  - section headers
  - cards
  - CTA blocks
  - audience items
  - FAQ items
- Keep components small, readable, and composable

## DRY Rules

- Keep implementation DRY
- Avoid duplicating layout, styling, and content structures
- Extract repeated UI into components instead of copy-pasting JSX
- Extract repeated content into arrays or structured data when appropriate
- Reuse utility classes and shared wrappers consistently

## Landing Page Rules

- Follow the planning in `docs/landing-page-plan.md`
- Keep the page focused on credibility, clarity, and conversion
- Make the UI feel professional, modern, and trustworthy
- Design mobile-first and verify desktop polish after mobile structure is solid
- Keep CTA paths obvious throughout the page

## Styling Rules

- Use a consistent design system with shared spacing, radius, typography, and color decisions
- Avoid ad hoc styling per section when the same pattern can be reused
- Keep visual hierarchy strong and easy to scan
- Avoid cluttered layouts and overly decorative elements that reduce trust

## Content Implementation

- Prefer data-driven rendering for repeated sections like programs, audiences, benefits, and FAQs
- Do not hardcode repeated content blocks separately if they share the same structure
- Keep copy clear and professional

## Quality Bar

- Each section should feel intentional, not template-like
- Reuse should not make the page feel repetitive
- Components should support future expansion without major rewrites
