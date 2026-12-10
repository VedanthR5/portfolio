# Warmer, more readable home sections

## Why

The hero works: contour lines, a violet glow, and the typing line give it light and depth. Below it, About, Experience and Projects are flat navy with gray text and lavender links. The text-heavy part of the page feels dim and grim. The fix is a few targeted changes, not a redesign.

## Goals

- The reading sections feel as alive as the hero without competing with the text.
- Body text and the small labels (dates, roles, links, notes) are easier to read.
- Each section's existing color (peach for About, gold for Experience, blue for Projects) is actually visible.

## Non-goals

- No change to the hero, the navbar, the blog, or the page structure, fonts or content.
- No light theme.

## Approaches considered

- **A. The hero's light carried down:** section glows plus faint contour lines. It feels the most like the hero, but on its own it leaves the text dim.
- **B. Lifted reading areas:** a lighter background, brighter text, bigger labels, and links in the section's color. It reads best, but on its own it's plain.
- **C. Light reading sections:** ruled out because it drops the dark identity and would need the blog redone.
- **Chosen: B + A**, picked from side-by-side screenshots of the live site.

## Design

**B: lifted reading areas** (in `src/home.css`)
- The page below the hero is `#0d101a`, a less blue slate than `#050816`. The hero keeps `#050816` and fades into the new color over about 260px, so there's no seam.
- `--home-body` changes from `#c9c9c4` to `#dedcd5`, and `--home-muted` from `#a1a5b3` to `#b6b9c4`.
- Label sizes: `.work-role` goes to 14.5px; `.work-when`, `.recognition-note` and `.work-place` go to 14px; `.work-links` goes to 15px. The mobile overrides are adjusted to keep the same step up.
- Spacing: `.work-line` margin-top goes from 4 to 8px, and `.work-links` margin-top from 8 to 12px.
- Links in About, Now, the work rows and the findings list are off-white (`--home-ink`) with an underline in the section's color (`--home-story`). On hover they turn white with a full-color underline.

**A: the hero's light** (in `src/home.css`)
- About, Experience and Projects each get a glow at the top right, where the contour lines are, plus a wide, faint wash. The glow mixes the section's color 45/55 with the hero's indigo (`#6366f1`), and blends with `screen`. A warm color alone turned brown on the dark background and looked like a stain, which is why the first version was revised. The gradients fade out well inside the area they're painted in, so no edge shows.
- Each of those sections also gets a corner of `herobg.png`, the hero's contour image, top right, at about 60% opacity, faded out at the edges with a mask.
- Contact keeps its existing contour bookend and gets no glow.

**Builder's calls**
- The new background goes on a home-only wrapper in `Home.jsx`, not on `.bg-primary` in `App.jsx`, because that wrapper also covers the blog routes.
- The glows reach past the section's width, so the home wrapper gets `overflow-x: clip` to prevent horizontal scrolling.
- The focus ring stays lavender.

## Checks

- The muted text and the link underlines keep at least 4.5:1 contrast against `#0d101a`.
- No horizontal scrollbar at 390px or 1280px.
- Screenshots of the hero transition, About, Experience and Projects on desktop and mobile.
- The blog pages are unchanged.
- `npm run lint`, `npm run test:blog` and `npm run build` all pass.
