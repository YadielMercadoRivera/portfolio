import { useMemo, useRef } from "react";
import type { Group, Mesh } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { useSceneTime } from "./useSceneTime";

// Each line: indent, then the token widths before and after an edit.
const LINES = [
  { indent: 0, versions: [[0.5, 0.8, 0.3], [0.5, 1.1]] },
  { indent: 0.25, versions: [[0.35, 0.9], [0.35, 0.5, 0.7]] },
  { indent: 0.25, versions: [[0.6, 0.4, 0.5], [0.8, 0.6]] },
  { indent: 0.5, versions: [[0.9, 0.3], [0.4, 0.4, 0.6]] },
  { indent: 0.5, versions: [[0.3, 0.7], [0.3, 1.1]] },
  { indent: 0.25, versions: [[0.45, 0.6], [0.45, 0.3, 0.4]] },
  { indent: 0, versions: [[0.4], [0.7]] },
];
const TOKEN_COLORS = ["#8ab4ff", "#f2f2f2", "#7ee0a8"];
const SECONDS_PER_LINE = 1.1;
const LEFT = -1.2;
const lineY = (row: number) => 0.62 - row * 0.24;

const CodeLine = ({ widths }: { widths: number[] }) =>
  widths.map((width, i) => {
    const start = widths.slice(0, i).reduce((sum, w) => sum + w + 0.08, 0);
    return (
      <mesh key={i} position={[start + width / 2, 0, 0]}>
        <boxGeometry args={[width, 0.1, 0.05]} />
        <meshStandardMaterial color={TOKEN_COLORS[i]} />
      </mesh>
    );
  });

/** Editor window where one line at a time is erased and rewritten. */
const CodeEditorModel = ({ color }: { color: string }) => {
  const panel = useMemo(() => new RoundedBoxGeometry(3.4, 2.3, 0.16, 4, 0.07), []);
  const lines = useRef<(Group | null)[][]>(LINES.map(() => []));
  const highlight = useRef<Mesh>(null);

  useSceneTime((time) => {
    const step = Math.floor(time / SECONDS_PER_LINE);
    const progress = time / SECONDS_PER_LINE - step;
    const activeRow = step % LINES.length;

    LINES.forEach((_, row) => {
      const editsDone = Math.floor((step - row - 1) / LINES.length) + 1;
      const editing = row === activeRow;
      const rewritten = editing && progress > 0.5;
      const shown = (editsDone + (rewritten ? 1 : 0)) % 2;
      const scale = editing ? Math.max(0.001, Math.abs(progress - 0.5) * 2) : 1;
      lines.current[row].forEach((group, version) => {
        if (!group) return;
        group.visible = version === shown;
        group.scale.x = scale;
      });
    });
    if (highlight.current) highlight.current.position.y = lineY(activeRow);
  });

  return (
    <group>
      <mesh geometry={panel}>
        <meshStandardMaterial color="#1b1d26" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.98, 0.085]}>
        <boxGeometry args={[3.26, 0.2, 0.03]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh ref={highlight} position={[0, lineY(0), 0.085]}>
        <boxGeometry args={[3.2, 0.2, 0.02]} />
        <meshStandardMaterial color={color} transparent opacity={0.3} />
      </mesh>
      {LINES.map((line, row) => (
        <group key={row} position={[0, lineY(row), 0.13]}>
          <mesh position={[-1.42, 0, 0]}>
            <boxGeometry args={[0.1, 0.06, 0.03]} />
            <meshStandardMaterial color="#6b7080" />
          </mesh>
          {line.versions.map((widths, version) => (
            <group
              key={version}
              ref={(g) => { lines.current[row][version] = g; }}
              position={[LEFT + line.indent, 0, 0]}
              visible={version === 0}
            >
              <CodeLine widths={widths} />
            </group>
          ))}
        </group>
      ))}
    </group>
  );
};

export default CodeEditorModel;
