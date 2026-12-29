# Yadiel Mercado Rivera: Portfolio

My personal portfolio, in English and Spanish. It covers game development, machine learning research, networking and web projects.

Each project has a short card on the main page. **View Page** opens that project's own set of slides, with an animated 3D object, the full description, videos or images, and links.

| Project | What it is |
| --- | --- |
| **Tsukumo Tempo** | Rhythm-action game made in Unreal Engine 5 |
| **Instructional Code Editor** | Research on fine-tuning CodeT5 and FLAN-T5 to edit code from written instructions |
| **The D.F.S** | Distributed file system in Python 3 |
| **Huellitas** | Pet adoption web app for Puerto Rico |

## Built with

- React, TypeScript and Vite
- Tailwind CSS
- Swiper for the slides
- three.js and React Three Fiber for the 3D objects
- tsParticles for the star background
- React Player for videos

## Where things are

| Path | What it holds |
| --- | --- |
| `src/components/projects.ts` | The list of projects and their settings |
| `src/components/Translation.json` | All the text, in English (`en`) and Spanish (`es`) |
| `src/components/Project.tsx` | The project card on the main page |
| `src/components/ProjectPage.tsx` | A project's own page |
| `src/components/three/` | The 3D objects |
| `src/components/contactLinks.ts` | The contact links |
| `public/projects/` | Each project's images and PDFs |
| `public/resume.pdf` | The résumé |

## Add a project

This example adds a project called `MYGAME`.

**1. Add it to the list.** In `src/components/projects.ts`, add `"MYGAME"` to `ProjectId`, then add an entry to `PROJECTS`:

```ts
{ id: "MYGAME", slug: "my-game", gradient: "from-[#ff8800] to-[#ff8800]", color: "#ff8800" },
```

`slug` is the page's address (`#/projects/my-game`) and the name of its image folder.

**2. Write its text.** In `src/components/Translation.json`, add these keys under both `en` and `es`:

| Key | Where it shows |
| --- | --- |
| `titleMYGAME` | Name of the project |
| `miniSummaryMYGAME` | Type of project, such as "Web App" |
| `summaryMYGAME` | Subtitle on its page |
| `cardMYGAME` | Short text on its card |
| `detailsMYGAME` | Full description; start a new paragraph with `\n` |
| `linkMYGAME`, `linkLabelMYGAME` | Optional link and its button text |

**3. Give it a 3D object.** Create a component in `src/components/three/` that takes a `color`, then add it to `MODELS` in `ProjectScene.tsx`. `CollarTag.tsx` is a good example to follow. To start quickly, reuse an existing one: `MYGAME: CollarTag`.

**4. Add its images (optional).** Put them in `public/projects/my-game/`. They appear in filename order, and the first three also show on the card. Images in an `early/` folder inside it get their own "Early Designs" slide.

The main page, the menu and the slide order update on their own. Slides with nothing to show are left out.

### Optional settings

Add these to the project's entry in `projects.ts`:

| Setting | What it does |
| --- | --- |
| `video` | Adds a Preview slide with a Vimeo, YouTube or video file link |
| `paper` | Adds a button that opens a PDF from `public/` |
| `figures` | Gives each image its own large slide and heading, for charts and diagrams. Lists one text key per image, such as `figureResults`. Each needs an image description (`figureResultsAlt`) and can have a caption (`figureResultsCaption`). |
| `hasDiagram` | Adds a "How It Works" slide, drawn in `ProjectDiagram.tsx` |

## Credits

- Interface icons: [Material Symbols](https://fonts.google.com/icons) by Google
- Brand logos: [Simple Icons](https://simpleicons.org)
- Skill icons: [Skill Icons](https://skillicons.dev)
