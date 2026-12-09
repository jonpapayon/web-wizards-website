import { nav } from "@/content/home";
import { LogoMark } from "./ui/LogoMark";
import { PrimaryAction } from "./ui/PrimaryAction";

export function Header() {
  return (
    <header className="bar">
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <a className="bar__brand" href="#top" aria-label="Web Wizards, inicio">
        <LogoMark className="bar__mark" />
        <span className="bar__name">Web Wizards</span>
      </a>
      <nav className="bar__nav" aria-label="Principal">
        <ul>
          {nav.map((l) => (
            <li key={l.href}>
              <a href={l.href}>
                <span className="mono">{l.n}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <PrimaryAction className="btn--sm" />
    </header>
  );
}
