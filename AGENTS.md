<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md

## Project

Warner & Woods website.

Purpose:

- Promote The Humanity Blueprint universe.
- Showcase books and characters.
- Grow newsletter subscribers.
- Act as the official franchise portal.

Tech stack:

- Next.js App Router
- TypeScript
- Tailwind CSS

---
## Mandatory Diagnostics

Before making changes:

1. Determine active Next.js app directory.
2. Determine active routing tree.
3. Verify browser output matches edited files.
4. Verify imports resolve.
5. Verify build succeeds.

Do not declare success based solely on file creation.

---
## Browser Truth Rule

The browser is the source of truth.

If the browser output does not match the code:

Stop implementation.

Diagnose project structure, routing, aliases, or build configuration before making additional changes.

---

## Read First

Before making changes:

1. Read branding.md
2. Read PROJECT_RULES.md
3. Inspect repository structure
4. Verify active Next.js app directory
5. Verify routes compile

Never assume project structure.

---

## Critical Project Knowledge

The active application is:

src/app/

Do not create another app router tree.

Do not create:

- app/
- src/app2/
- duplicate routing structures

without explicit instruction.

---

## Required Validation

Before reporting success:

- Run build
- Verify routes exist
- Verify navigation works
- Verify browser output matches code

Do not declare completion based solely on file creation.

---

## Navigation Rules

Navigation must:

- Render exactly once.
- Come from the shared layout.
- Remain responsive.

Do not duplicate navbars on individual pages.

---

## Footer Rules

Footer must:

- Render exactly once.
- Come from shared layout.
- Not be duplicated on pages.

---

## Component Rules

Prefer reusable components.

Examples:

- Navbar
- Footer
- Hero
- BookCard
- CharacterCard
- Timeline
- NewsletterSignup

Avoid duplicated UI code.

---

## Route Inventory

Current routes:

/
/books
/characters
/universe
/media
/news
/about
/contact

Preserve route URLs.

---

## Development Priorities

Highest priority:

1. Homepage
2. Books
3. Characters
4. Universe
5. Newsletter

Lower priority:

- Media
- Contact
- News

---

## Design Direction

Influences:

- The Expanse
- Mass Effect
- NASA
- Apple product pages

Feel:

- Premium
- Scientific
- Cinematic
- Optimistic

Avoid:

- Generic corporate design
- Fantasy themes
- Cartoon styling

---

## Git Workflow

Before major changes:

Create a commit.

After major milestones:

Create a commit.

Never perform large refactors without a rollback point.

---

## Definition of Done

A task is complete only if:

- Build succeeds.
- Browser output matches expectations.
- Navigation works.
- Responsive layout works.
- No duplicate layout components exist.

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
