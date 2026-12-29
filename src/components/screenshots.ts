// Finds every image placed in public/projects/<slug>/ and public/projects/<slug>/early/, in filename order.
const files = import.meta.glob<string>("/public/projects/**/*.{png,jpg,jpeg,webp,gif,avif}", {
  eager: true,
  query: "?url",
  import: "default",
});

const imagesIn = (folder: string) =>
  Object.keys(files)
    .filter((path) => path.slice(0, path.lastIndexOf("/")) === `/public/projects/${folder}`)
    .sort()
    .map((path) => files[path]);

export const getScreenshots = (slug: string) => imagesIn(slug);
export const getEarlyDesigns = (slug: string) => imagesIn(`${slug}/early`);
