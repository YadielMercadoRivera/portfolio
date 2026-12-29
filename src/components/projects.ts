export type ProjectId = "TSUKUMO" | "CODEEDIT" | "DFS" | "HUELLITAS";

export type ProjectInfo = {
  id: ProjectId;
  /** Used in the page address and as the folder name in public/projects/. */
  slug: string;
  gradient: string;
  color: string;
  /** Vimeo, YouTube or video file link. The Preview slide appears once this is set. */
  video?: string;
  /** Shows the "How it works" diagram slide. */
  hasDiagram?: boolean;
};

export const PROJECTS: ProjectInfo[] = [
  { id: "TSUKUMO", slug: "tsukumo", gradient: "from-[#363379] to-[#4c47a4]", color: "#4c47a4", video: "https://player.vimeo.com/video/1053277652?h=fd21a70e21" },
  { id: "CODEEDIT", slug: "code-editor", gradient: "from-[#fcdb21] to-[#fcdb21]", color: "#fcdb21", hasDiagram: true },
  { id: "DFS", slug: "dfs", gradient: "from-[#c91818] to-[#c91818]", color: "#c91818", hasDiagram: true },
  { id: "HUELLITAS", slug: "huellitas", gradient: "from-[#9abd97] to-[#9abd97]", color: "#9abd97" },
];
