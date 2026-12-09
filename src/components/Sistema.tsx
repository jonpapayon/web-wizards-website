"use client";
import { useEffect, useState } from "react";
import { sistema, type NodeId } from "@/content/home";

type Pt = { x: number; y: number };
type Geo = {
  w: number;
  h: number;
  core: { x: number; y: number; w: number; h: number };
  ins: Pt[];
  outs: Pt[];
  inLabel: (p: Pt) => { x: number; y: number; anchor: "start" | "middle" | "end" };
  outLabel: (p: Pt) => { x: number; y: number; anchor: "start" | "middle" | "end" };
  inPath: (p: Pt) => string;
  outPath: (p: Pt) => string;
};

const spread = (n: number, a: number, b: number) =>
  Array.from({ length: n }, (_, i) => (n === 1 ? (a + b) / 2 : a + ((b - a) * i) / (n - 1)));
const hCurve = (x1: number, y1: number, x2: number, y2: number) => {
  const mx = (x1 + x2) / 2;
  return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
};
const vCurve = (x1: number, y1: number, x2: number, y2: number) => {
  const my = (y1 + y2) / 2;
  return `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`;
};

// Escritorio: entradas a la izquierda, proceso al centro, resultados a la derecha (800 x 500)
const WIDE: Geo = (() => {
  const core = { x: 400, y: 250, w: 196, h: 86 };
  return {
    w: 800,
    h: 500,
    core,
    ins: spread(sistema.inputs.length, 120, 380).map((y) => ({ x: 170, y })),
    outs: spread(sistema.outputs.length, 70, 430).map((y) => ({ x: 630, y })),
    inLabel: (p) => ({ x: p.x - 20, y: p.y + 5, anchor: "end" }),
    outLabel: (p) => ({ x: p.x + 20, y: p.y + 5, anchor: "start" }),
    inPath: (p) => hCurve(p.x + 8, p.y, core.x - core.w / 2, core.y),
    outPath: (p) => hCurve(core.x + core.w / 2, core.y, p.x - 8, p.y),
  };
})();

// Teléfono: entradas arriba, proceso al centro, resultados en columna abajo (360 x 600)
const TALL: Geo = (() => {
  const core = { x: 180, y: 220, w: 220, h: 64 };
  return {
    w: 360,
    h: 600,
    core,
    ins: [70, 180, 290].slice(0, sistema.inputs.length).map((x) => ({ x, y: 40 })),
    outs: spread(sistema.outputs.length, 340, 570).map((y) => ({ x: 130, y })),
    inLabel: (p) => ({ x: p.x, y: p.y + 34, anchor: "middle" }),
    outLabel: (p) => ({ x: p.x + 22, y: p.y + 5, anchor: "start" }),
    inPath: (p) => vCurve(p.x, p.y + 44, core.x, core.y - core.h / 2),
    outPath: (p) => `M${core.x - core.w / 2 + 24},${core.y + core.h / 2} C${core.x - core.w / 2 + 24},${p.y} ${core.x - core.w / 2 + 24},${p.y} ${p.x - 8},${p.y}`,
  };
})();

export function Sistema() {
  const [active, setActive] = useState(1);
  const svc = sistema.services[active];
  const on = (id: NodeId) => svc.nodes.includes(id);
  const [tall, setTall] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(max-width: 560px)");
    const sync = () => setTall(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const g = tall ? TALL : WIDE;

  return (
    <section className="sistema" id="sistema" aria-labelledby="sistema-h">
      <header className="sistema__head">
        <p className="label mono">
          <span>02</span> {sistema.label}
        </p>
        <h2 id="sistema-h" className="sistema__title" data-reveal>
          {sistema.title}
        </h2>
        <p className="sistema__intro">{sistema.intro}</p>
      </header>

      <div className="sistema__body">
        <ul className="svc" aria-label="Servicios">
          {sistema.services.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                className="svc__btn"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <span className="svc__n mono">{String(i + 1).padStart(2, "0")}</span>
                <span className="svc__t">{s.title}</span>
              </button>
            </li>
          ))}
        </ul>

        <figure className="dia" aria-live="polite">
          <svg
            viewBox={`0 0 ${g.w} ${g.h}`}
            role="img"
            aria-label={`${svc.title}: conecta ${[...sistema.inputs, ...sistema.outputs]
              .filter((n) => on(n.id))
              .map((n) => n.label)
              .join(", ")} con tu proceso comercial.`}
          >
            {sistema.inputs.map((n, i) => (
              <path key={`l-${n.id}`} className={`dia__line${on(n.id) ? " is-on" : ""}`} d={g.inPath(g.ins[i])} />
            ))}
            {sistema.outputs.map((n, i) => (
              <path key={`l-${n.id}`} className={`dia__line${on(n.id) ? " is-on" : ""}`} d={g.outPath(g.outs[i])} />
            ))}

            <g className="dia__core">
              <rect x={g.core.x - g.core.w / 2} y={g.core.y - g.core.h / 2} width={g.core.w} height={g.core.h} />
              <text x={g.core.x} y={g.core.y + 6} textAnchor="middle">
                {sistema.core}
              </text>
            </g>

            {[...sistema.inputs.map((n, i) => ({ n, p: g.ins[i], l: g.inLabel(g.ins[i]) })),
              ...sistema.outputs.map((n, i) => ({ n, p: g.outs[i], l: g.outLabel(g.outs[i]) }))].map(({ n, p, l }) => (
              <g key={n.id} className={`dia__node${on(n.id) ? " is-on" : ""}`}>
                <rect x={p.x - 8} y={p.y - 8} width="16" height="16" />
                <text x={l.x} y={l.y} textAnchor={l.anchor}>
                  {n.label}
                </text>
              </g>
            ))}
          </svg>
          <figcaption className="dia__cap">
            <span className="dia__cap-t">{svc.title}</span>
            <span className="dia__cap-p">{svc.text}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
