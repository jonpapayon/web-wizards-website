/**
 * Copy del home. Un solo lugar para todo el texto.
 * Voz: consultor directo. "Tú" para el dueño del negocio, "nosotros" para el trabajo.
 * Frases cortas, sin adjetivos de relleno, sin cifras ni testimonios que no podamos sostener.
 * Palabras de la casa: prospecto, cita, visita, cotización, seguimiento, proceso comercial.
 */

export const meta = {
  title: "Web Wizards: consultoría de tecnología para PYMES en México",
  description:
    "Sitios web, agentes de WhatsApp y automatización de citas, cotizaciones y seguimiento para pequeñas y medianas empresas. Solicita un diagnóstico de tu negocio.",
};

export const whatsappMessage = "Hola, quiero solicitar un diagnóstico para mi negocio.";

/** La acción principal: idéntica en la barra, el hero y el cierre. */
export const primaryAction = "Solicitar diagnóstico";

export const nav = [
  { href: "#problema", label: "Problema", n: "01" },
  { href: "#sistema", label: "Soluciones", n: "02" },
  { href: "#metodo", label: "Método", n: "03" },
  { href: "#sectores", label: "Sectores", n: "04" },
];

export const hero = {
  kicker: "Consultoría de tecnología para PYMES · México",
  // Cada elemento es una línea del titular; la línea marcada lleva el subrayado amarillo
  lines: ["Tecnología", "que hace", "avanzar", "negocios."],
  highlight: 2,
  lead:
    "Diseñamos sistemas digitales que ayudan a las empresas a captar oportunidades, atender clientes y automatizar procesos comerciales.",
  secondary: "Ver soluciones",
  note: "Sitios web · Agentes de WhatsApp · Automatización",
};

export const problema = {
  label: "El problema",
  title: "Dónde se pierden clientes hoy",
  items: [
    { title: "Un prospecto escribe y nadie contesta.", text: "Pregunta el precio un sábado; el lunes ya cotizó con alguien más." },
    { title: "La cotización se envía y ahí se queda.", text: "Nadie da seguimiento y la venta se enfría sin que se note." },
    { title: "La cita no se confirma.", text: "Sin recordatorio, el lugar queda vacío y la agenda se descuadra." },
    { title: "El cliente anterior no vuelve.", text: "Ya te compró una vez, pero nadie le volvió a escribir." },
    { title: "Todo depende de tareas manuales.", text: "Copiar datos, mandar mensajes uno por uno, revisar la agenda a mano." },
  ],
};

/** Nodos del diagrama del sistema. Cada servicio enciende los nodos que toca. */
export type NodeId = "web" | "whatsapp" | "base" | "agenda" | "cotiza" | "segui" | "recorda" | "herram";

export const sistema = {
  label: "Soluciones",
  title: "Un solo sistema comercial",
  intro:
    "No son herramientas sueltas: el sitio, WhatsApp, la agenda y el seguimiento trabajan como un mismo proceso. Elige un servicio para ver qué conecta.",
  core: "Tu proceso comercial",
  inputs: [
    { id: "web", label: "Sitio web" },
    { id: "whatsapp", label: "WhatsApp" },
    { id: "base", label: "Clientes anteriores" },
  ] as { id: NodeId; label: string }[],
  outputs: [
    { id: "agenda", label: "Citas y visitas" },
    { id: "cotiza", label: "Cotizaciones" },
    { id: "segui", label: "Seguimiento" },
    { id: "recorda", label: "Recordatorios" },
    { id: "herram", label: "Tus herramientas" },
  ] as { id: NodeId; label: string }[],
  services: [
    { title: "Sitios web profesionales", text: "Explican qué haces y llevan cada visita a una conversación.", nodes: ["web", "agenda"] },
    { title: "Agentes de WhatsApp", text: "Responden precios, horarios y dudas a cualquier hora, y pasan a una persona cuando hace falta.", nodes: ["whatsapp", "agenda", "cotiza"] },
    { title: "Citas, visitas y cotizaciones", text: "Se agendan y se envían sin ir y venir de mensajes.", nodes: ["web", "whatsapp", "agenda", "cotiza"] },
    { title: "Seguimiento de prospectos", text: "Cada prospecto recibe su siguiente mensaje a tiempo.", nodes: ["whatsapp", "segui"] },
    { title: "Reactivación de clientes", text: "Volvemos a escribir a quien ya te compró.", nodes: ["base", "segui"] },
    { title: "Confirmaciones y recordatorios", text: "Menos citas olvidadas y menos lugares vacíos.", nodes: ["whatsapp", "agenda", "recorda"] },
    { title: "Automatización comercial", text: "Las tareas repetidas dejan de depender de una persona.", nodes: ["web", "whatsapp", "base", "segui", "recorda"] },
    { title: "Integración de herramientas", text: "Calendario, hojas de cálculo y CRM conectados al mismo proceso.", nodes: ["base", "herram", "agenda"] },
  ] as { title: string; text: string; nodes: NodeId[] }[],
};

export const demo = {
  label: "Así se ve",
  time: "21:40",
  title: "Un mensaje fuera de horario, atendido.",
  text: "El agente responde, ofrece horarios libres, deja la cita en tu calendario y programa el recordatorio. Tú lo ves en la mañana.",
  chatLabel: "Conversación de WhatsApp entre un cliente y el agente de un negocio",
  contact: "Tu negocio",
  status: "en línea",
  messages: [
    { from: "in", text: "Hola, ¿tienen lugar para limpieza facial esta semana?", time: "21:38" },
    { from: "out", text: "Hola. Sí: jueves 11:00 o viernes 17:30. ¿Cuál prefieres?", time: "21:38" },
    { from: "in", text: "El jueves", time: "21:39" },
    { from: "out", text: "Listo: jueves 11:00. Te mando un recordatorio un día antes.", time: "21:40" },
  ] as { from: "in" | "out"; text: string; time: string }[],
  event: { day: "Jue", time: "11:00", title: "Limpieza facial", state: "Confirmada · recordatorio programado" },
};

export const metodo = {
  label: "Método",
  title: "Cómo trabajamos",
  steps: [
    { title: "Analizamos el negocio", text: "Cómo llegan tus clientes, quién responde, quién da seguimiento y con qué herramientas." },
    { title: "Identificamos oportunidades", text: "Marcamos dónde se pierde tiempo o ventas y qué conviene resolver primero." },
    { title: "Diseñamos e implementamos", text: "Construimos la solución sobre tus herramientas y la dejamos funcionando con tu equipo." },
    { title: "Medimos y optimizamos", text: "Revisamos qué pasa con cada mensaje, cita y cotización, y ajustamos." },
  ],
};

/** Cómo empieza la venta en cada sector: cita, visita o cotización. */
export const sectores = {
  label: "Sectores",
  title: "Para negocios que venden por cita, visita o cotización",
  text: "Si tus ventas empiezan con una conversación, el mismo sistema se adapta a tu sector.",
  modes: ["Cita", "Visita", "Cotización"],
  rows: [
    { name: "Clínicas y consultorios", marks: [1, 0, 0] },
    { name: "Spas y centros de estética", marks: [1, 0, 0] },
    { name: "Inmobiliarias", marks: [0, 1, 0] },
    { name: "Paneles solares", marks: [0, 1, 1] },
    { name: "Automotrices", marks: [1, 0, 1] },
    { name: "Constructoras", marks: [0, 1, 1] },
    { name: "Remodelación", marks: [0, 1, 1] },
    { name: "Escuelas privadas", marks: [0, 1, 0] },
    { name: "Despachos profesionales", marks: [1, 0, 1] },
  ],
};

export const cierre = {
  label: "Siguiente paso",
  lines: ["Solicita un", "diagnóstico."],
  text: "Cuéntanos por WhatsApp cómo atiendes y vendes hoy, y te decimos qué conviene mejorar primero.",
};

export const footer = {
  lede: "Consultoría de tecnología para PYMES en México.",
};
