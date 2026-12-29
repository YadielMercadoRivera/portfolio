import ghidraLogo from "../assets/ghidra.png";
import gdbLogo from "../assets/gdb.svg";
import x64dbgLogo from "../assets/xdb.png";

export const SKILLS = [
  {
    key: "skillsLang",
    icons: [
      { id: "c",     name: "C" },
      { id: "cs",    name: "C#" },
      { id: "cpp",   name: "C++" },
      { id: "ts",    name: "TypeScript" },
      { id: "js",    name: "JavaScript" },
      { id: "java",  name: "Java" },
      { id: "lua",   name: "Lua" },
      { id: "php",   name: "PHP" },
      { id: "py",    name: "Python" },
      { id: "mysql", name: "MySQL" },
    ],
  },
  {
    key: "skillsTools",
    icons: [
      { id: "git",     name: "Git" },
      { id: "docker",  name: "Docker" },
      { id: "vscode",  name: "VS Code" },
      { id: "linux",   name: "Linux" },
      { id: "windows", name: "Windows" },
      { id: "vite",    name: "Vite" },
      { id: "mongodb", name: "MongoDB" },
    ],
  },
  {
    key: "skillsWeb",
    icons: [
      { id: "react",    name: "React" },
      { id: "nextjs",   name: "Next.js" },
      { id: "tailwind", name: "Tailwind CSS" },
      { id: "nodejs",   name: "Node.js" },
      { id: "html",     name: "HTML" },
      { id: "css",      name: "CSS" },
    ],
  },
  {
    key: "skillsGame",
    icons: [
      { id: "unity",  name: "Unity" },
      { id: "unreal", name: "Unreal Engine 5" },
      { id: "godot",  name: "Godot" },
    ],
  },
  {
    key: "skillsRE",
    icons: [
      { img: ghidraLogo, name: "Ghidra" },
      { img: gdbLogo, name: "GDB" },
      { img: x64dbgLogo, name: "x64dbg" },
    ],
  },
] as const;