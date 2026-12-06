<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->


# Gabee — Project Memory and Development Guidelines

## 1. Project Overview

Gabee is an online storefront focused on personalized
photographic products and meaningful printed memories.

This repository contains ONLY the Gabee storefront frontend.

The goal is to build a maintainable, responsive, accessible,
and reliable storefront that integrates with an existing
Java/Spring Boot backend.

## 2. Technology Stack

The project uses:

- Next.js 16 with App Router
- React
- TypeScript
- Tailwind CSS v4
- shadcn/ui with Base UI and Vega preset
- Java/Spring Boot REST API as the backend

Do not introduce additional frameworks, UI libraries,
state management solutions, or styling libraries without
a clear technical justification.

Do not use Styled Components.

Before implementing Next.js-specific functionality,
consult the documentation bundled with the installed
Next.js version, as instructed in the automatically
generated section of this file.

## 3. Frontend Architecture

Follow a pragmatic feature-based architecture combined
with Next.js App Router.

Directory responsibilities:

- app/: routes, pages, layouts, and Next.js conventions
- features/: storefront-specific features and behavior
- components/ui/: generic and reusable UI components
- components/layout/: shared storefront layout components
- lib/: shared technical utilities and infrastructure
- public/: static assets

Architecture guidelines:

- Keep pages focused on composing components and features.
- Keep feature-specific logic within its corresponding feature.
- Extract reusable components when there is a clear reason.
- Avoid unnecessary layers, abstractions, and directories.
- Do not introduce complex architectural patterns without
  demonstrated requirements.
- Preserve the existing project structure whenever possible.

Product routes must use IDs:

/produtos/[id]

## 4. Backend Integration

The backend is an independent Java/Spring Boot application.

Rules:

- Do not invent API endpoints.
- Do not invent DTO fields or response structures.
- Verify actual API contracts before implementing integrations.
- Keep business validation and authorization in the backend.
- Never trust client-side prices as authoritative.
- Handle loading, empty, and error states.
- Avoid exposing sensitive information in client-side code.
- Do not expose private credentials or server-only secrets.

The frontend is responsible for presentation, interaction,
navigation, and user experience.

The backend is responsible for business rules, authorization,
data integrity, and persistence.

## 5. Visual Identity

Follow the official Gabee brandbook.

The visual style should be contemporary, warm, personal,
and emotionally meaningful.

Avoid generic storefront aesthetics, excessive decoration,
and unnecessarily complex visual effects.

### Typography

| Font | Usage |
| --- | --- |
| **Libre Baskerville** | Headings and highlighted text |
| **Manrope** | Body text, descriptions, and informational content |
| **Homemade Apple** | Decorative details, short phrases, and handwritten elements |

Typography guidelines:

- Use Manrope as the default interface font.
- Use Libre Baskerville for headings and editorial highlights.
- Use Homemade Apple sparingly for decorative accents.
- Prioritize readability, contrast, and accessibility.
- Maintain a consistent typographic hierarchy.

### Official Brand Colors

| Color | Hex |
| --- | --- |
| Brown | #583325 |
| Burgundy | #8F2D3E |
| Yellow | #F3BB4A |
| Olive | #A29F31 |
| Blue | #599FCA |
| Cream | #FDFDE8 |

Use semantic design tokens whenever possible.

Do not hardcode brand colors repeatedly across components
when an existing design token can be reused.

### Brand Assets

- Use official Gabee logos and visual assets.
- Do not recreate or reinterpret the official logo.
- Preserve the proportions and identity of brand assets.
- Use the official brandbook as the visual reference.
- Do not invent visual identity rules when references
  are unavailable.

## 6. React and Next.js Guidelines

- Prefer Server Components when appropriate.
- Use Client Components only when client-side interactivity
  or browser-specific APIs are required.
- Add "use client" only where necessary.
- Keep components focused on clear responsibilities.
- Use TypeScript types and interfaces appropriately.
- Avoid using `any` without justification.
- Prefer readable code over unnecessary abstractions.
- Follow Next.js App Router conventions.
- Use semantic HTML.
- Ensure responsive layouts for mobile and desktop.

Do not migrate the project to Vite or React Router.

## 7. Styling and UI Components

- Use Tailwind CSS v4 for styling.
- Use the existing shadcn/ui configuration.
- Preserve Base UI and the Vega preset.
- Reuse existing components where appropriate.
- Keep the global stylesheet focused on shared styles,
  design tokens, and global configuration.
- Avoid introducing alternative styling systems.

Prioritize:

- Accessibility
- Responsiveness
- Readability
- Consistent spacing
- Reusable components
- Visual consistency with the Gabee brandbook

## 8. Development Rules

- Prefer simple, readable, and maintainable solutions.
- Do not overengineer.
- Do not modify unrelated files.
- Do not introduce unnecessary dependencies.
- Do not silently change architectural decisions.
- Do not remove existing functionality without justification.
- Do not run destructive commands without authorization.
- Never run `npm audit fix --force` automatically.
- Do not commit or push changes without explicit authorization.
- Do not modify the backend without explicit authorization.
- Always prioritize minimal diffs: make only the smallest changes necessary to fulfill the request.
- Avoid unrelated refactoring, unnecessary formatting changes, and modifications to unrelated files.
- Preserve existing behavior unless a change is explicitly required.


When requirements are unclear, ambiguous, or incomplete,
ask targeted clarifying questions before implementation
rather than making assumptions.

Once the requirements are clarified, implement the simplest
solution consistent with the existing architecture.

Explain important implementation decisions so the developer
can understand, maintain, and evolve the application.

## 9. Agent Workflow

Before implementing substantial changes:

1. Read the relevant project files.
2. Review existing components and conventions.
3. Identify the required changes.
4. Explain the proposed approach.
5. Identify the files that will be modified.

During implementation:

1. Respect the existing architecture.
2. Implement only the requested scope.
3. Avoid unrelated refactoring.
4. Reuse existing dependencies and components.
5. Keep the code understandable.

After implementation:

1. Run `npm run lint`.
2. Run `npm run build`.
3. Report any errors or limitations.
4. Summarize the changes.
5. Explain important technical decisions.

Do not claim that checks passed unless they were
actually executed successfully.

## 10. Learning and Maintainability

The project is also a software engineering learning
environment.

The developer should be able to understand, explain,
debug, test, and maintain the generated code.

When introducing unfamiliar patterns or APIs:

- Briefly explain their purpose.
- Explain why they are appropriate.
- Prefer straightforward implementations.
- Avoid unnecessary complexity.
- Highlight important trade-offs.

AI may assist with implementation, but architectural
decisions, correctness, and maintainability must remain
under developer control.
