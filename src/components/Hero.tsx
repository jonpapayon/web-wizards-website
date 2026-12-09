import { hero } from "@/content/home";
import { GridField } from "./GridField";
import { PrimaryAction } from "./ui/PrimaryAction";

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-h">
      <GridField className="hero__field" />
      <p className="hero__kicker mono">{hero.kicker}</p>
      <h1 id="hero-h" className="hero__title" aria-label={hero.lines.join(" ")}>
        {hero.lines.map((line, i) => (
          <span
            key={line}
            className={`hero__line hero__line--${i + 1}${i === hero.highlight ? " is-mark" : ""}`}
            style={{ "--i": i } as React.CSSProperties}
            aria-hidden="true"
          >
            <span>{line}</span>
          </span>
        ))}
      </h1>
      <div className="hero__foot">
        <p className="hero__lead">{hero.lead}</p>
        <div className="hero__actions">
          <PrimaryAction />
          <a className="link" href="#sistema">
            {hero.secondary}
          </a>
        </div>
      </div>
      <p className="hero__note mono" aria-hidden="true">
        {hero.note}
      </p>
    </section>
  );
}
