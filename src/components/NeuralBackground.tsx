// 신경망 모양의 장식용 배경입니다. 빌드할 때 한 번 계산되어 정적인 SVG로 출력됩니다.
const SIZE = 1200;
const CELLS = 9;
const MAX_DISTANCE = 185;

type Node = { x: number; y: number; r: number };

// 빌드할 때마다 같은 모양이 나오도록 고정된 시드를 사용합니다.
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

function createNetwork() {
  const random = createRandom(3134);
  const cell = SIZE / CELLS;
  const nodes: Node[] = [];

  for (let row = 0; row < CELLS; row++) {
    for (let col = 0; col < CELLS; col++) {
      nodes.push({
        x: Math.round((col + 0.1 + random() * 0.8) * cell),
        y: Math.round((row + 0.1 + random() * 0.8) * cell),
        r: random() > 0.8 ? 5.5 : 2.5 + Math.round(random() * 10) / 10,
      });
    }
  }

  const edges: string[] = [];
  nodes.forEach((a, i) => {
    nodes.slice(i + 1).forEach((b) => {
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (distance < MAX_DISTANCE && random() > 0.25) {
        edges.push(`M${a.x} ${a.y}L${b.x} ${b.y}`);
      }
    });
  });

  return { nodes, edges, signals: edges.filter((_, i) => i % 11 === 0) };
}

const { nodes, edges, signals } = createNetwork();

export default function NeuralBackground() {
  return (
    <svg
      className="neural"
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <path className="neural-edges" d={edges.join("")} />
      {signals.map((d, i) => (
        <path
          key={d}
          className="neural-signal"
          d={d}
          pathLength={1}
          style={{ animationDelay: `${-((i * 1.7) % 7)}s` }}
        />
      ))}
      {nodes.map(({ x, y, r }) => (
        <g key={`${x}-${y}`}>
          {r > 5 && <circle className="neural-halo" cx={x} cy={y} r={r * 2.6} />}
          <circle className="neural-node" cx={x} cy={y} r={r} />
        </g>
      ))}
    </svg>
  );
}
