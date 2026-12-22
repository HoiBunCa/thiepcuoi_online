function quad(p0, c, p1, t) {
  const u = 1 - t;
  return [
    u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0],
    u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1],
  ];
}

function angle(p0, c, p1, t) {
  const dx = 2 * (1 - t) * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]);
  const dy = 2 * (1 - t) * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]);
  return (Math.atan2(dy, dx) * 180) / Math.PI;
}

export function Stem({ p0, c, p1, width = 1.3 }) {
  return (
    <path
      d={`M${p0} Q${c} ${p1}`}
      fill="none"
      stroke="#93a886"
      strokeWidth={width}
      strokeLinecap="round"
    />
  );
}

export function Wheat({ p0, c, p1 }) {
  const grains = [];
  for (let i = 0; i < 9; i++) {
    const t = 0.58 + i * 0.05;
    const [x, y] = quad(p0, c, p1, t);
    const a = angle(p0, c, p1, t) + 90;
    const side = i % 2 ? 28 : -28;
    grains.push(
      <ellipse
        key={i}
        cx={x}
        cy={y}
        rx="2.3"
        ry="5.6"
        fill="#d9c08a"
        stroke="#bfa36a"
        strokeWidth=".5"
        transform={`rotate(${a + side} ${x} ${y})`}
      />,
    );
  }
  return (
    <g>
      <Stem p0={p0} c={c} p1={p1} />
      {grains}
    </g>
  );
}

export function Daisy({ at, r, petals = 12 }) {
  return (
    <g transform={`translate(${at})`}>
      {Array.from({ length: petals }, (_, i) => (
        <ellipse
          key={i}
          cy={-r * 0.6}
          rx={r * 0.2}
          ry={r * 0.48}
          fill="#fffdf7"
          stroke="#e4dccb"
          strokeWidth=".6"
          transform={`rotate(${(360 / petals) * i})`}
        />
      ))}
      <circle r={r * 0.3} fill="#e8b84a" />
      <circle r={r * 0.3} fill="none" stroke="#c99a2e" strokeWidth=".6" />
    </g>
  );
}

export function Leaf({ at, rot, size = 1 }) {
  return (
    <ellipse
      cx={at[0]}
      cy={at[1]}
      rx={3.2 * size}
      ry={9 * size}
      fill="#a9bc9a"
      opacity=".9"
      transform={`rotate(${rot} ${at[0]} ${at[1]})`}
    />
  );
}

const HYDRANGEA_TINTS = ["#cfe1f0", "#a9cbe4", "#8fb8d8", "#bcd6ea"];

/** Cụm cẩm tú cầu: các bông nhỏ 4 cánh xếp vòng quanh tâm. */
export function Hydrangea({ at, r = 18 }) {
  const florets = [[0, 0]];
  for (let ring = 1; ring <= 2; ring++) {
    const count = ring * 6;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + ring;
      florets.push([Math.cos(a) * r * 0.45 * ring, Math.sin(a) * r * 0.45 * ring]);
    }
  }
  const petal = r * 0.2;
  return (
    <g transform={`translate(${at})`}>
      {florets.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i * 23})`}>
          {[0, 90, 180, 270].map((deg) => (
            <ellipse
              key={deg}
              cy={-petal * 0.7}
              rx={petal * 0.55}
              ry={petal * 0.8}
              fill={HYDRANGEA_TINTS[(i + deg / 90) % HYDRANGEA_TINTS.length]}
              transform={`rotate(${deg})`}
            />
          ))}
          <circle r={petal * 0.22} fill="#f4f8fb" />
        </g>
      ))}
    </g>
  );
}

const PEONY_LAYERS = [
  { count: 9, dist: 0.58, rx: 0.36, ry: 0.5, fill: "#f8e7e7", spin: 0 },
  { count: 8, dist: 0.4, rx: 0.32, ry: 0.42, fill: "#f3d3d7", spin: 20 },
  { count: 6, dist: 0.24, rx: 0.26, ry: 0.32, fill: "#ebbcc4", spin: 8 },
];

/** Bông mẫu đơn nhiều lớp cánh. */
export function Peony({ at, r = 36 }) {
  return (
    <g transform={`translate(${at})`}>
      {PEONY_LAYERS.map((layer, li) =>
        Array.from({ length: layer.count }, (_, i) => {
          const deg = (360 / layer.count) * i + layer.spin;
          return (
            <ellipse
              key={`${li}-${i}`}
              cy={-r * layer.dist}
              rx={r * layer.rx}
              ry={r * layer.ry}
              fill={layer.fill}
              stroke="#e2b3bb"
              strokeWidth=".7"
              transform={`rotate(${deg})`}
            />
          );
        }),
      )}
      <circle r={r * 0.14} fill="#f6dfb6" stroke="#dfb878" strokeWidth=".6" />
      {Array.from({ length: 8 }, (_, i) => (
        <circle
          key={i}
          cx={Math.cos((i / 8) * Math.PI * 2) * r * 0.1}
          cy={Math.sin((i / 8) * Math.PI * 2) * r * 0.1}
          r={r * 0.025}
          fill="#c9963c"
        />
      ))}
    </g>
  );
}

/** Đoá hoa cho góc trên trái; lật gương bằng CSS cho các góc còn lại. */
export function CornerBloom({ className }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden>
      <Wheat p0={[40, 40]} c={[120, 60]} p1={[188, 52]} />
      <Wheat p0={[40, 40]} c={[60, 120]} p1={[52, 188]} />
      <Leaf at={[112, 92]} rot={-45} size={2.2} />
      <Leaf at={[150, 40]} rot={-80} size={1.8} />
      <Leaf at={[40, 150]} rot={-10} size={1.8} />
      <Leaf at={[92, 128]} rot={-20} size={1.6} />
      <Leaf at={[130, 74]} rot={-70} size={1.5} />
      <Stem p0={[40, 40]} c={[110, 70]} p1={[150, 74]} width={1.6} />
      <Stem p0={[40, 40]} c={[70, 110]} p1={[78, 142]} width={1.6} />
      <Hydrangea at={[122, 30]} r={26} />
      <Hydrangea at={[30, 124]} r={22} />
      <Daisy at={[150, 74]} r={14} />
      <Daisy at={[78, 142]} r={13} />
      <Daisy at={[100, 104]} r={9} />
      <circle cx="170" cy="96" r="4" fill="#ecc768" />
      <circle cx="104" cy="162" r="4" fill="#ecc768" />
      <Peony at={[56, 56]} r={44} />
    </svg>
  );
}

/** Bó hoa tròn đặt giữa lề trái/phải. */
export function SideBouquet({ className }) {
  return (
    <svg className={className} viewBox="0 0 180 180" aria-hidden>
      <Leaf at={[40, 52]} rot={-50} size={2} />
      <Leaf at={[140, 54]} rot={50} size={2} />
      <Leaf at={[36, 128]} rot={-130} size={1.9} />
      <Leaf at={[144, 126]} rot={130} size={1.9} />
      <Leaf at={[90, 24]} rot={0} size={1.7} />
      <Leaf at={[90, 158]} rot={0} size={1.7} />
      <Wheat p0={[90, 90]} c={[150, 70]} p1={[176, 30]} />
      <Wheat p0={[90, 90]} c={[30, 110]} p1={[6, 152]} />
      <Hydrangea at={[56, 62]} r={24} />
      <Hydrangea at={[126, 122]} r={24} />
      <Daisy at={[128, 56]} r={15} />
      <Daisy at={[52, 124]} r={14} />
      <Daisy at={[150, 92]} r={9} />
      <Daisy at={[28, 90]} r={9} />
      <circle cx="104" cy="40" r="4" fill="#ecc768" />
      <circle cx="76" cy="146" r="4" fill="#ecc768" />
      <Peony at={[90, 90]} r={36} />
    </svg>
  );
}

/** Vòng hoa nằm ngang, đối xứng qua bông mẫu đơn ở giữa. */
export function FloralGarland({ className }) {
  const side = (flip) => {
    const x = (v) => (flip ? 280 - v : v);
    return (
      <g key={flip ? "r" : "l"}>
        <Stem p0={[140, 44]} c={[x(80), 18]} p1={[x(14), 50]} width={1.5} />
        <Wheat p0={[140, 44]} c={[x(90), 70]} p1={[x(36), 66]} />
        <Leaf at={[x(70), 30]} rot={flip ? 70 : -70} size={1.3} />
        <Leaf at={[x(112), 30]} rot={flip ? 110 : -110} size={1.2} />
        <Leaf at={[x(40), 40]} rot={flip ? 60 : -60} size={1} />
        <Hydrangea at={[x(96), 40]} r={17} />
        <Daisy at={[x(52), 44]} r={10} />
        <Daisy at={[x(24), 50]} r={7} />
        <circle cx={x(72)} cy={56} r="3.5" fill="#ecc768" />
      </g>
    );
  };
  return (
    <svg className={className} viewBox="0 0 280 84" aria-hidden>
      {side(false)}
      {side(true)}
      <Peony at={[140, 42]} r={28} />
    </svg>
  );
}

function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function Petal() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden>
      <path d="M10 1C15 6 15 13 10 19 5 13 5 6 10 1Z" fill="#f3d3d7" stroke="#e2b3bb" strokeWidth=".6" />
    </svg>
  );
}

function MiniBloom({ kind }) {
  return (
    <svg viewBox="-20 -20 40 40" aria-hidden>
      {kind === "daisy" && <Daisy at={[0, 0]} r={18} />}
      {kind === "hydrangea" && <Hydrangea at={[0, 0]} r={16} />}
      {kind === "peony" && <Peony at={[0, 0]} r={18} />}
    </svg>
  );
}

const BLOSSOM_KINDS = ["petal", "daisy", "petal", "hydrangea", "petal", "peony"];

/** Hoa nhỏ và cánh hoa rơi chầm chậm; vị trí cố định theo `seed` để không nhảy khi render lại. */
export function FallingBlossoms({ className, count = 9, seed = 1 }) {
  const rand = seeded(seed);
  const items = Array.from({ length: count }, (_, i) => {
    const kind = BLOSSOM_KINDS[i % BLOSSOM_KINDS.length];
    const duration = 16 + rand() * 12;
    return {
      kind,
      style: {
        "--x": `${Math.round(rand() * 80)}%`,
        "--s": `${Math.round((kind === "petal" ? 10 : 20) + rand() * 10)}px`,
        "--t": `${duration.toFixed(1)}s`,
        "--d": `${(-rand() * duration).toFixed(1)}s`,
        "--drift": `${Math.round(rand() * 60 - 30)}px`,
        "--spin": `${Math.round(180 + rand() * 360) * (rand() > 0.5 ? 1 : -1)}deg`,
      },
    };
  });
  return (
    <div className={className} aria-hidden>
      {items.map((item, i) => (
        <span key={i} className="blossom" style={item.style}>
          {item.kind === "petal" ? <Petal /> : <MiniBloom kind={item.kind} />}
        </span>
      ))}
    </div>
  );
}

const WILD = {
  wheat: [
    [[30, 300], [42, 200], [96, 92]],
    [[18, 300], [6, 190], [40, 66]],
    [[46, 300], [92, 232], [162, 150]],
  ],
  daisies: [
    [[14, 300], [30, 250], [70, 200], 12],
    [[6, 300], [0, 262], [22, 236], 10],
    [[40, 300], [82, 280], [122, 246], 13],
    [[26, 300], [58, 236], [64, 146], 9],
    [[52, 300], [120, 286], [190, 262], 8],
  ],
  leaves: [
    [[34, 268], -35],
    [[20, 255], 25, 0.8],
    [[58, 262], -55],
    [[90, 272], -70, 0.8],
    [[46, 224], -20, 0.7],
  ],
  buds: [[52, 178], [104, 218], [140, 196], [28, 210]],
};

/** Cụm hoa dại mọc từ góc dưới trái. */
export function Wildflowers({ className }) {
  return (
    <svg className={className} viewBox="0 0 240 300" aria-hidden>
      {WILD.wheat.map(([p0, c, p1], i) => (
        <Wheat key={`w${i}`} p0={p0} c={c} p1={p1} />
      ))}
      {WILD.leaves.map(([at, rot, size], i) => (
        <Leaf key={`l${i}`} at={at} rot={rot} size={size} />
      ))}
      {WILD.daisies.map(([p0, c, p1], i) => (
        <Stem key={`s${i}`} p0={p0} c={c} p1={p1} />
      ))}
      {WILD.buds.map((at, i) => (
        <circle key={`b${i}`} cx={at[0]} cy={at[1]} r="3" fill="#ecc768" />
      ))}
      {WILD.daisies.map(([, , p1, r], i) => (
        <Daisy key={`d${i}`} at={p1} r={r} />
      ))}
    </svg>
  );
}

const VINE = {
  stem: "M40 760 C104 712 104 680 92 642 S22 572 36 522 S108 440 90 396 S26 312 42 268 S100 186 84 142 S46 52 58 10",
  branches: [
    [[92, 642], [126, 630], [146, 598]],
    [[36, 522], [62, 508], [82, 480]],
    [[90, 396], [118, 384], [134, 356]],
    [[42, 268], [20, 250], [16, 220]],
    [[84, 142], [116, 132], [128, 104]],
    [[58, 10], [40, 20], [30, 40]],
  ],
  wheat: [
    [[36, 522], [8, 480], [14, 420]],
    [[42, 268], [96, 248], [118, 196]],
    [[92, 642], [60, 600], [58, 560]],
  ],
  daisies: [
    [[146, 598], 19],
    [[82, 480], 14],
    [[16, 220], 15],
    [[30, 40], 13],
    [[70, 300], 10],
    [[118, 520], 11],
    [[24, 610], 12],
    [[112, 236], 10],
  ],
  hydrangeas: [
    [[134, 356], 28],
    [[128, 104], 25],
    [[24, 704], 24],
    [[30, 440], 18],
    [[150, 690], 16],
  ],
  leaves: [
    [[70, 700], -50, 1.5],
    [[100, 610], 40, 1.4],
    [[50, 560], -30, 1.3],
    [[62, 460], 50, 1.5],
    [[104, 420], -40, 1.35],
    [[60, 340], 35, 1.4],
    [[28, 300], -25, 1.3],
    [[96, 210], 45, 1.5],
    [[70, 120], -35, 1.35],
    [[66, 70], 30, 1.2],
    [[112, 660], -65, 1.2],
    [[40, 380], 60, 1.2],
    [[50, 175], -55, 1.2],
  ],
  buds: [[110, 666], [24, 560], [112, 470], [60, 200], [100, 60], [140, 300], [12, 500]],
};

/** Dây hoa dọc (cẩm tú cầu, cúc dại, bông lúa) mọc từ dưới lên. */
export function FloralVine({ className }) {
  return (
    <svg className={className} viewBox="-10 0 190 770" aria-hidden>
      <path d={VINE.stem} fill="none" stroke="#93a886" strokeWidth="2.2" strokeLinecap="round" />
      {VINE.wheat.map(([p0, c, p1], i) => (
        <Wheat key={`w${i}`} p0={p0} c={c} p1={p1} />
      ))}
      {VINE.branches.map(([p0, c, p1], i) => (
        <Stem key={`s${i}`} p0={p0} c={c} p1={p1} width={1.7} />
      ))}
      {VINE.leaves.map(([at, rot, size], i) => (
        <Leaf key={`l${i}`} at={at} rot={rot} size={size} />
      ))}
      {VINE.hydrangeas.map(([at, r], i) => (
        <Hydrangea key={`h${i}`} at={at} r={r} />
      ))}
      {VINE.buds.map((at, i) => (
        <circle key={`b${i}`} cx={at[0]} cy={at[1]} r="4" fill="#ecc768" />
      ))}
      {VINE.daisies.map(([at, r], i) => (
        <Daisy key={`d${i}`} at={at} r={r} />
      ))}
    </svg>
  );
}
