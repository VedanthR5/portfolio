# Warmer Home Sections Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Lift the home page's reading sections (a lighter slate background, brighter text, larger labels, links in each section's color) and carry the hero's light into them (section-colored glows plus a corner of the contour image).

**Architecture:** CSS only, in `src/home.css`, scoped by a new home-only wrapper `.home-page` in `Home.jsx` so the blog routes are unaffected. Glows and contours are `::before`/`::after` on `.home-section`, behind content (`z-index: -1` inside the section's own stacking context).

**Tech Stack:** React 19, Vite 8, plain CSS (`color-mix`, `mask-image`).

**Spec:** `docs/superpowers/specs/2026-12-09-home-sections-warmth-design.md`

## Global Constraints

- Hero, navbar, blog, fonts and content are unchanged.
- Page color below the hero: `#0d101a`. The hero keeps `#050816` and fades into the new color over about 260px.
- `--home-body: #dedcd5`, `--home-muted: #b6b9c4`.
- Muted text and link underlines keep at least 4.5:1 contrast against `#0d101a`.
- No horizontal scrolling at any width.
- The user's direction: the lights blend in without visible edges, while being as noticeable as possible.

## Review Focus

- Narrow phones (390px): glows and contours must not cause sideways scrolling or sit behind body text at full strength.
- A deep link such as `/#project-zero`, and Back from the blog: the hero fade and glows must still render correctly when the page doesn't start at the top.
- The blog route after visiting home: it keeps its own background, because the wrapper only exists on Home.
- Reduced motion: nothing here animates, so there's nothing to turn off. Confirm no transition was added.
- The navbar's scrolled state stays `#050816` at 95% over the slate. Check that the edge doesn't look like a band.

---

### Task 1: Home wrapper, reading-area lift (B), and section lights (A)

**Files:**
- Modify: `src/components/Home.jsx` (the returned fragment becomes `<div className="home-page">…</div>`; the hero's wrapper div gains the class `home-hero`)
- Modify: `src/home.css` (`:root` tokens; `.recognition-note`, `.work-when`, `.work-role`, `.work-place`, `.work-line`, `.work-links`; the link rule at the top; the `max-width: 639px` overrides; new `.home-page`, `.home-hero`, and `.home-section::before/::after` rules)

**Interfaces:**
- Produces: `.home-page` (background `#0d101a`, `overflow-x: clip`) and `.home-hero` (background `#050816`, a fade `::after`). The sections read their color from the existing `--home-story`.

- [ ] **Step 1:** Add the wrapper classes in `Home.jsx`.
- [ ] **Step 2:** Apply the B tokens, label sizes (`.work-role` 14.5px, `.work-when`/`.recognition-note`/`.work-place` 14px, `.work-links` 15px with 12px margin-top, `.work-line` 8px margin-top; mobile `.work-role` 13.5px) and link colors (`--home-ink` text with a `--home-story` underline at 70%; white with a full underline on hover; the same for `.finding-issue`).
- [ ] **Step 3:** Add the A lights: a radial glow at about 22–26% of `--home-story` behind each section heading, and `herobg.png` top right at about 0.6 opacity with a `closest-side` radial mask. Contact gets neither, since it already has its bookend. The gradients must end inside their own boxes so no edges show.
- [ ] **Step 4:** Verify with Playwright screenshots at 1280px and 390px (hero→About transition, About, Experience, Projects, Contact), and `document.documentElement.scrollWidth === innerWidth` at both widths. Expected: no visible glow edges and no sideways scroll.
- [ ] **Step 5:** Visit `/blog`. Expected: its background matches what it was before.
- [ ] **Step 6:** Run `npm run lint && npm run test:blog && npm run build`. Expected: 0 errors, 6 tests pass, and the build succeeds.
