"use client";
import { useEffect, useRef, useState } from "react";
import { demo } from "@/content/home";

/**
 * Demostración: la conversación aparece mensaje a mensaje al entrar en pantalla
 * y al final la cita cae en el calendario. Con movimiento reducido se ve completa.
 */
export function Demo() {
  const ref = useRef<HTMLDivElement>(null);
  const total = demo.messages.length + 1; // + el evento del calendario
  const [shown, setShown] = useState(total);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShown(0);
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        for (let k = 1; k <= total; k++) timers.push(window.setTimeout(() => setShown(k), 450 + k * 900));
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [total]);

  const typing = shown < demo.messages.length && shown > 0;

  return (
    <section className="demo ground-mark" id="demo" aria-labelledby="demo-h">
      <div className="demo__text">
        <p className="label mono">{demo.label}</p>
        <p className="demo__time" aria-hidden="true">
          {demo.time}
        </p>
        <h2 id="demo-h" className="demo__title">
          {demo.title}
        </h2>
        <p className="demo__p">{demo.text}</p>
      </div>

      <div className="demo__stage" ref={ref}>
        <div className="phone" role="img" aria-label={demo.chatLabel}>
          <div className="phone__top">
            <span className="phone__avatar" aria-hidden="true" />
            <span>
              <strong>{demo.contact}</strong>
              <small>{typing ? "escribiendo…" : demo.status}</small>
            </span>
          </div>
          <ol className="phone__chat">
            {demo.messages.map((m, i) => (
              <li key={i} className={`msg msg--${m.from}${i < shown ? " is-in" : ""}`}>
                {m.text}
                <time>{m.time}</time>
              </li>
            ))}
          </ol>
        </div>
        <div className={`event${shown >= total ? " is-in" : ""}`} aria-hidden={shown < total}>
          <span className="event__day mono">
            {demo.event.day}
            <b>{demo.event.time}</b>
          </span>
          <span className="event__body">
            <strong>{demo.event.title}</strong>
            <small>{demo.event.state}</small>
          </span>
        </div>
      </div>
    </section>
  );
}
