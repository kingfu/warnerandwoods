# PROJECT_RULES.md

## Project Overview

This repository contains the official Warner & Woods website for:

- The Humanity Blueprint universe
- Harbinger in the Night
- Sojourner in the Sky

Tech stack:

- Next.js App Router
- TypeScript
- Tailwind CSS

---

# AI Operating Rules

Before making any changes:

1. Inspect the workspace structure.
2. Identify the active Next.js app directory.
3. Verify path aliases.
4. Verify routing structure.
5. Verify existing shared components.
6. Verify build status.

Never assume the project structure.

---

# Active Application Structure

The active application is:

src/app/

All routing changes must occur in:

src/app/

Do not create duplicate app routers.

Do not create:

app/
app2/
src/app2/

without explicit instruction.

---

# Routing Rules

Before modifying routes:

1. Verify the route already exists.
2. Preserve route URLs.
3. Preserve navigation functionality.

Current routes:

/
/books
/characters
/universe
/media
/news
/about
/contact

---

# Navigation Rules

Navigation must:

- Appear exactly once per page.
- Be rendered through the shared layout.
- Remain responsive.
- Be visible on desktop and mobile.

Do not create page-specific navigation components unless explicitly requested.

Preferred structure:

Layout
├── Navbar
├── Page Content
└── Footer

---

# Footer Rules

Footer must:

- Appear exactly once.
- Be rendered from the shared layout.
- Not be duplicated on pages.

---

# Component Guidelines

Create reusable components whenever possible.

Preferred locations:

src/components

Examples:

Navbar
Footer
Hero
BookCard
CharacterCard
Timeline
NewsletterSignup

Avoid duplicating component code across pages.

---

# Homepage Rules

Homepage is the highest priority page.

Goals:

1. Explain Humanity Blueprint.
2. Highlight featured books.
3. Encourage newsletter signup.
4. Drive visitors deeper into the universe.

All major homepage redesigns should:

- Preserve navigation.
- Preserve responsiveness.
- Preserve accessibility.

---

# UI Design Rules

Visual Style:

- Premium
- Cinematic
- Sci-fi
- Modern

Influences:

- The Expanse
- Mass Effect
- NASA
- Apple product pages

Avoid:

- Generic corporate designs
- Fantasy styling
- Steampunk styling
- Cartoon styling

---

# Color System

Primary Background:
#050608

Secondary Background:
#0B1020

Primary Accent:
#5FE1FF

Secondary Accent:
#D65A31

Primary Text:
#F8FAFC

Secondary Text:
#94A3B8

---

# Content Rules

Tone:

- Intelligent
- Scientific
- Professional
- Optimistic

Avoid:

- Excessive marketing language
- Clickbait
- Generic AI copy

Focus on:

- Exploration
- Discovery
- Humanity
- Technology
- First contact

---

# Build Rules

Before reporting success:

Run:

npm run build

Success may only be reported if:

- Build succeeds.
- Routes compile.
- Imports resolve.
- No duplicate layouts exist.

Do not claim completion based solely on file creation.

---

# Debugging Rules

When something appears broken:

First determine:

1. Which route is being rendered.
2. Which layout is being used.
3. Which component is being rendered.
4. Whether the browser output matches the code.

Never assume a file is active simply because it exists.

---

# Git Rules

Before major changes:

Create a commit.

Recommended commit checkpoints:

- Project setup
- Routing complete
- Navigation complete
- Homepage redesign
- Character system
- Timeline system
- Production release

---

# Definition of Done

A feature is complete only when:

- The code compiles.
- The browser displays the expected result.
- Navigation still works.
- Mobile layout works.
- Production build succeeds.