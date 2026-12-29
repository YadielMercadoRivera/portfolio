import arrowDownIcon from "../assets/icons/arrow_drop_down.svg";
import Icon from "./Icon";
import { useTranslation } from "./Translate";
import type { ProjectId } from "./projects";

const CodeEditDiagram = () => {
  const { GetTranslatedText } = useTranslation();
  const steps = [
    { title: "flowInput", note: GetTranslatedText("flowInputNote") },
    { title: "flowModel", note: "CodeT5-base / FLAN-T5-base" },
    { title: "flowOutput", note: GetTranslatedText("flowOutputNote") },
    { title: "flowEval", note: GetTranslatedText("flowEvalNote") },
  ];

  return (
    <ol className="flex w-[85vw] max-w-md flex-col items-center">
      {steps.map((step, i) => (
        <li key={step.title} className="flex w-full flex-col items-center">
          {i > 0 && <Icon src={arrowDownIcon} className="w-8 h-8" />}
          <div className="w-full rounded-lg border border-(--accent) bg-[#161616] px-4 py-3">
            <p className="text-base font-bold">{GetTranslatedText(step.title)}</p>
            <p className="text-sm text-gray-300">{step.note}</p>
          </div>
        </li>
      ))}
    </ol>
  );
};

const Box = ({ x, y, w, label }: { x: number; y: number; w: number; label: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={56} rx={10} fill="#161616" stroke="var(--accent)" strokeWidth={2} />
    <text x={x + w / 2} y={y + 34} textAnchor="middle" fill="#fff" fontSize={18} fontWeight={700}>{label}</text>
  </g>
);

const FileSystemDiagram = () => {
  const { GetTranslatedText } = useTranslation();
  const note = { fill: "#d1d5db", fontSize: 17, fontFamily: "monospace" };

  return (
    <svg viewBox="0 0 480 440" role="img" aria-label={GetTranslatedText("dfsAlt")} className="w-[90vw] max-w-xl max-h-[62vh]">
      <defs>
        <marker id="dfs-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" fill="#fff" />
        </marker>
      </defs>
      <g stroke="#fff" strokeWidth={2} fill="none" markerEnd="url(#dfs-arrow)">
        <path d="M100 66V186" />
        <path d="M320 218H234" />
        <path d="M100 374V250" />
        <path d="M395 248V402H234" markerStart="url(#dfs-arrow)" />
      </g>
      <Box x={10} y={8} w={180} label={GetTranslatedText("dfsList")} />
      <Box x={10} y={190} w={220} label={GetTranslatedText("dfsMeta")} />
      <Box x={320} y={190} w={150} label={GetTranslatedText("dfsCopy")} />
      <Box x={10} y={374} w={220} label={GetTranslatedText("dfsData")} />
      <text x={114} y={132} {...note}>list</text>
      <text x={114} y={318} {...note}>reg</text>
      <text x={277} y={206} textAnchor="middle" {...note}>put, get</text>
      <text x={277} y={242} textAnchor="middle" {...note}>dblks</text>
      <text x={315} y={390} textAnchor="middle" {...note}>put, get</text>
      <text x={315} y={426} textAnchor="middle" {...note}>{GetTranslatedText("dfsBlocks")}</text>
    </svg>
  );
};

const ProjectDiagram = ({ id }: { id: ProjectId }) => {
  if (id === "CODEEDIT") return <CodeEditDiagram />;
  if (id === "DFS") return <FileSystemDiagram />;
  return null;
};

export default ProjectDiagram;
