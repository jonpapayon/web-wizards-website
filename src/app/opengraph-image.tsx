import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { hero } from "@/content/home";

export const alt = "Web Wizards: consultoría de tecnología para PYMES en México";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const YELLOW = "#F5E900";
const CARBON = "#191919";
const ORANGE = "#FF593D";
const PAPER = "#F5F1E8";

// W modular 5×4
const W_GRID = [
  [1, 0, 0, 0, 1],
  [1, 0, 1, 0, 1],
  [1, 0, 1, 0, 1],
  [0, 1, 0, 1, 0],
];

export default async function Image() {
  const [archivo, plex] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/ArchivoBlack-Regular.ttf")),
    readFile(join(process.cwd(), "assets/fonts/IBMPlexMono-Medium.ttf")),
  ]);

  const cell = 58;
  const gap = 14;
  const step = cell + gap;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: PAPER,
          color: CARBON,
          fontFamily: "Archivo Black",
        }}
      >
        {/* Bloque amarillo con la W recortada */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 360,
            height: 630,
            background: YELLOW,
            display: "flex",
            overflow: "hidden",
          }}
        >
          <svg
            width={5 * cell + 4 * gap}
            height={4 * cell + 3 * gap}
            style={{ position: "absolute", left: 26, bottom: 40 }}
          >
            {W_GRID.flatMap((row, r) =>
              row.map((on, c) =>
                on ? (
                  <rect key={`${r}-${c}`} x={c * step} y={r * step} width={cell} height={cell} fill={CARBON} />
                ) : null
              )
            )}
          </svg>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            padding: "56px 64px",
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontFamily: "IBM Plex Mono",
              fontSize: 22,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            <div style={{ width: 14, height: 14, background: ORANGE }} />
            Consultoría de tecnología · PYMES
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 76,
              lineHeight: 0.92,
              letterSpacing: -2,
              maxWidth: 740,
            }}
          >
            {hero.lines.join(" ")}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: `5px solid ${CARBON}`,
              paddingTop: 18,
              width: 700,
            }}
          >
            <div style={{ display: "flex", fontSize: 30, letterSpacing: -0.5 }}>WEB WIZARDS</div>
            <div
              style={{
                display: "flex",
                fontFamily: "IBM Plex Mono",
                fontSize: 20,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              Web · WhatsApp · Automatización
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Archivo Black", data: archivo, style: "normal", weight: 400 },
        { name: "IBM Plex Mono", data: plex, style: "normal", weight: 500 },
      ],
    }
  );
}
