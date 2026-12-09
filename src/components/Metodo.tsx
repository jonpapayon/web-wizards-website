"use client";
import { useEffect, useRef, useState } from "react";
import { metodo } from "@/content/home";

/**
 * Método: el número gigante queda fijo mientras los pasos pasan a su lado;
 * cambia al paso que cruza el centro de la pantalla. El scroll es el del navegador.
 */
export function Metodo() {
  const [step, setStep] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = list.current?.querySelectorAll<HTMLElement>("[data-step]");
    if (!items) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="metodo" id="metodo" aria-labelledby="metodo-h">
      <div className="metodo__pin">
        <p className="label mono">
          <span>03</span> {metodo.label}
        </p>
        <h2 id="metodo-h" className="metodo__title">
          {metodo.title}
        </h2>
        <div className="metodo__num" aria-hidden="true">
          {metodo.steps.map((_, i) => (
            <span key={i} className={i === step ? "is-on" : ""}>
              {i + 1}
            </span>
          ))}
        </div>
        <div className="metodo__bar" aria-hidden="true">
          {metodo.steps.map((_, i) => (
            <i key={i} className={i <= step ? "is-on" : ""} />
          ))}
        </div>
      </div>
      <ol className="metodo__steps" ref={list}>
        {metodo.steps.map((s, i) => (
          <li key={s.title} data-step={i} className={i === step ? "is-on" : ""}>
            <span className="mono">Paso {i + 1} / {metodo.steps.length}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
