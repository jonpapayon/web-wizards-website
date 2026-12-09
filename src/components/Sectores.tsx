"use client";
import { useState } from "react";
import { sectores } from "@/content/home";

/** Matriz de sectores: cada fila marca si su venta empieza por cita, visita o cotización. */
export function Sectores() {
  const [mode, setMode] = useState<number | null>(null);

  return (
    <section className="sectores" id="sectores" aria-labelledby="sectores-h">
      <header className="sectores__head">
        <p className="label mono">
          <span>04</span> {sectores.label}
        </p>
        <h2 id="sectores-h" className="sectores__title" data-reveal>
          {sectores.title}
        </h2>
        <p className="sectores__p">{sectores.text}</p>
      </header>

      <div className="matrix" data-mode={mode ?? "all"}>
        <div className="matrix__modes" role="group" aria-label="Filtrar por cómo empieza la venta">
          {sectores.modes.map((m, i) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === i}
              onClick={() => setMode(mode === i ? null : i)}
            >
              {m}
            </button>
          ))}
        </div>
        <ul className="matrix__rows">
          {sectores.rows.map((r, i) => {
            const dim = mode !== null && !r.marks[mode];
            return (
              <li key={r.name} data-dim={dim || undefined} data-reveal style={{ "--d": i } as React.CSSProperties}>
                <span className="matrix__name">{r.name}</span>
                <span className="matrix__cells">
                  {r.marks.map((on, k) => (
                    <i
                      key={k}
                      className={`${on ? "is-on" : ""}${mode === k ? " is-col" : ""}`}
                      title={on ? sectores.modes[k] : undefined}
                    />
                  ))}
                  <span className="sr">
                    {sectores.modes.filter((_, k) => r.marks[k]).join(" y ")}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
