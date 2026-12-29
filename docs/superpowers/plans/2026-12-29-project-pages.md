# Project Pages Implementation Plan

**Goal:** Summary cards in the main slider, a detail slider per project, icon image files, one 3D object per project.
**Architecture:** Hash routes (`#/projects/<slug>`, works on any static host) switch between the main Swiper and `ProjectPage`. 3D is lazy-loaded with React Three Fiber.
**Spec:** docs/superpowers/specs/2026-12-29-project-pages-design.md
**Execution:** inline; checks are type check, lint, build and browser (the project has no test runner).

## Review focus
Unknown project address; browser Back from a directly opened page; missing link/video/screenshots; reduced motion or no WebGL; long text on phones.

## Tasks
- [x] Fixes: `contacts.ts` -> `contactLinks.ts`, drop unused `App` import, `ProjectGrid` uses `SLIDE.FIRST_PROJECT`, remove the stretch rule on slide images.
- [x] Icons: `src/assets/icons/*.svg`, white; used in `Navbar`, `Contacts`, `ProjectPage`.
- [x] Routes and data: `route.ts` (`useProjectSlug`, `projectHref`), `projects.ts` (`slug`, `video?`, `diagram?`), `screenshots.ts` (files in `public/projects/<slug>/`).
- [x] Card (`Project.tsx`), page (`ProjectPage.tsx`), diagrams (`ProjectDiagram.tsx`), EN/ES text.
- [x] 3D: `three/ProjectScene.tsx` plus `Cassette`, `CodeEditorModel`, `FileSystemModel`.
- [x] Verify: tsc, eslint, build, browser at desktop and phone sizes in both languages.
