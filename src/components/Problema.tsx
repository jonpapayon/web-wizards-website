import { problema } from "@/content/home";

export function Problema() {
  return (
    <section className="problema ground-ink" id="problema" aria-labelledby="problema-h">
      <div className="problema__aside">
        <p className="label mono">
          <span>01</span> {problema.label}
        </p>
        <p className="problema__count" aria-hidden="true">
          {String(problema.items.length).padStart(2, "0")}
        </p>
        <h2 id="problema-h" className="problema__title">
          {problema.title}
        </h2>
      </div>
      <ol className="problema__list">
        {problema.items.map((it, i) => (
          <li key={it.title} className="leak" data-reveal style={{ "--d": i } as React.CSSProperties}>
            <span className="leak__n mono" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="leak__t">{it.title}</h3>
            <p className="leak__p">{it.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
