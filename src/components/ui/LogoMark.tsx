import type { SVGProps } from "react";

/** Rejilla 5×4 de la W modular de Web Wizards (1 = módulo lleno). */
export const W_GRID = [
  [1, 0, 0, 0, 1],
  [1, 0, 1, 0, 1],
  [1, 0, 1, 0, 1],
  [0, 1, 0, 1, 0],
] as const;

const CELL = 10;
const GAP = 2.5;
const STEP = CELL + GAP;

/** Símbolo de la marca: W de 10 módulos. Toma el color del texto; decorativo salvo que se le dé título. */
export function LogoMark({ title, ...rest }: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg
      viewBox={`0 0 ${5 * CELL + 4 * GAP} ${4 * CELL + 3 * GAP}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
      {...rest}
    >
      {W_GRID.flatMap((row, r) =>
        row.map((on, c) =>
          on ? <rect key={`${r}-${c}`} x={c * STEP} y={r * STEP} width={CELL} height={CELL} /> : null
        )
      )}
    </svg>
  );
}
