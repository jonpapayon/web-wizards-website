import { primaryAction } from "@/content/home";
import { WHATSAPP_URL } from "@/lib/contact";
import { Arrow } from "./Arrow";

/** La acción principal, con las mismas palabras en la barra, el hero y el cierre. Abre WhatsApp. */
export function PrimaryAction({ className = "" }: { className?: string }) {
  return (
    <a className={`btn ${className}`.trim()} href={WHATSAPP_URL} target="_blank" rel="noopener">
      <span>{primaryAction}</span>
      <Arrow />
    </a>
  );
}
