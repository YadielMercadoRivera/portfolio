# Project pages, icon images and 3D objects

Status: approved 2026-12-29

## Why
The portfolio should let a visitor skim every project, then open the one they care about
and see it in detail. Assumed audience: recruiters and game/security people.

## Design
- **Main slider:** one card per project: title, type, short summary, up to three screenshots, View Page.
- **Project page:** its own vertical slider at its own address: title + 3D object, full description,
  video/demo, screenshots or diagram, links + Back. Slides with no content are left out.
- **Back** (button or browser) returns to the card the visitor left.
- **Icons:** image files in the project: Material icons (menu, arrow, back) and GitHub, LinkedIn, itch.io logos.
- **Navbar:** Home goes home; the menu icon opens languages.
- **3D:** TSUKUMO cassette with turning reels; code editor with lines being rewritten; D.F.S nodes passing
  blocks. Title slides only, loaded on demand, still for reduced motion.
- **Fixes:** grid buttons landing one slide early; `Contacts.tsx`/`contacts.ts` clash breaking the build.
- All new text in English and Spanish.

## Non-goals
Replacing the star background; a navigable 3D world; inventing project facts, links or screenshots.

## Approaches
1. A 3D object per project: memorable, gives non-visual projects a visual. **Chosen.**
2. Starfield fly-through: simpler, less personal.
3. Full 3D world: slow on phones, hides the work.

## Still needed from the owner
TSUKUMO screenshots and video link, résumé PDF, D.F.S link, portfolio repository link.

## Added: Huellitas (approved 2026-12-29)
Sage green `#9ABD97`; collar tag with a paw, swinging, plus a trail of paw prints that light up. Finished-app
screenshots on the card and Screenshots slide; `early/` images on an Early Designs slide. The text states which
screens exist and which features are API only.
