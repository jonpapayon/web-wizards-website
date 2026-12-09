import { cierre, footer, nav } from "@/content/home";
import { GridField } from "./GridField";
import { LogoMark } from "./ui/LogoMark";
import { PrimaryAction } from "./ui/PrimaryAction";

export function Cierre() {
  return (
    <footer className="cierre ground-ink" id="contacto">
      <section className="cierre__cta" aria-labelledby="cierre-h">
        <GridField className="cierre__field" cell={22} gap={4} />
        <p className="label mono">{cierre.label}</p>
        <h2 id="cierre-h" className="cierre__title">
          {cierre.lines.map((l) => (
            <span key={l}>{l} </span>
          ))}
        </h2>
        <div className="cierre__row">
          <p>{cierre.text}</p>
          <PrimaryAction className="btn--mark" />
        </div>
      </section>
      <div className="cierre__base">
        <a className="bar__brand" href="#top" aria-label="Web Wizards, inicio">
          <LogoMark className="bar__mark" />
          <span className="bar__name">Web Wizards</span>
        </a>
        <p>{footer.lede}</p>
        <nav aria-label="Pie de página">
          <ul>
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mono">© {new Date().getFullYear()} Web Wizards</p>
      </div>
    </footer>
  );
}
