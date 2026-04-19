import { useParams, Link } from "react-router-dom";

type Detalle = {
  badge: string;
  title: string;
  highlight?: string;
  date: string;
  modalidad: string;
  alcance: string;
  tipoAcm: string;
  asistencia: string;
  countdown: [string, string][];
  desc: string[];
  feature1: { icon: string; title: string; desc: string };
  feature2: { icon: string; title: string; desc: string };
  agenda: { time: string; title: string; sub: string }[];
};

const detalles: Record<string, Detalle> = {
  roadmap: {
    badge: "ROADMAP 2026",
    title: "ROADMAP",
    highlight: "DEL COMITÉ",
    date: "14/05/2026",
    modalidad: "Presencial",
    alcance: "Abierto a todo público",
    tipoAcm: "Sesión Abierta",
    asistencia: "Sin tope",
    countdown: [
      ["26", "Días"],
      ["12", "Hrs"],
      ["48", "Min"],
      ["10", "Seg"],
    ],
    desc: [
      "Presentación pública del plan de trabajo del Comité de Ciberseguridad ACM UNSA para la gestión 2026.",
      "Compartiremos el calendario completo de talleres, los pilares técnicos a entrenar y las oportunidades de incorporación al equipo.",
    ],
    feature1: {
      icon: "calendar_month",
      title: "12 Eventos Planificados",
      desc: "Cinco talleres prácticos, dos competencias CTF, seis reuniones operativas. Todo presencial.",
    },
    feature2: {
      icon: "groups",
      title: "Convocatoria Abierta",
      desc: "Cómo postular al comité, perfiles que buscamos y compromiso requerido para la gestión 2026.",
    },
    agenda: [
      {
        time: "18:30",
        title: "Apertura · Bienvenida",
        sub: "Cristhian Taipe — Responsable del Comité",
      },
      {
        time: "18:45",
        title: "Plan de Trabajo 2026",
        sub: "Calendario y objetivos por trimestre",
      },
      {
        time: "19:30",
        title: "Pilares Técnicos del Año",
        sub: "Web, Pwn, Crypto, Forensics, OSINT",
      },
      {
        time: "20:00",
        title: "Q&A y Convocatoria",
        sub: "Cómo unirse al comité",
      },
    ],
  },
  "taller-1-core-skills": {
    badge: "TALLER 01 · CORE SKILLS",
    title: "CORE",
    highlight: "SKILLS CTF",
    date: "07/05/2026",
    modalidad: "Presencial · Laboratorio",
    alcance: "Abierto a todo público",
    tipoAcm: "Workshop (Taller Práctico)",
    asistencia: "~10 personas",
    countdown: [
      ["19", "Días"],
      ["08", "Hrs"],
      ["00", "Min"],
      ["00", "Seg"],
    ],
    desc: [
      "Taller 100% práctico enfocado en habilidades base para CTF: Linux para CTF, recon rápido, bash y python básico.",
      "Cierra con un mini CTF en vivo donde los asistentes aplican lo aprendido bajo condiciones cronometradas.",
    ],
    feature1: {
      icon: "terminal",
      title: "Linux & Recon",
      desc: "Comandos esenciales, navegación rápida en filesystems extraños y herramientas de reconocimiento.",
    },
    feature2: {
      icon: "code",
      title: "Bash + Python",
      desc: "Scripting mínimo viable para automatizar enumeración y resolver retos sin perder tiempo.",
    },
    agenda: [
      {
        time: "09:00",
        title: "Setup · Linux para CTF",
        sub: "Verificación de laboratorio y herramientas",
      },
      {
        time: "10:00",
        title: "Recon Rápido",
        sub: "Patrones para extraer información en segundos",
      },
      {
        time: "11:30",
        title: "Bash & Python Básico",
        sub: "Mini-scripts para resolver retos",
      },
      {
        time: "13:00",
        title: "Mini CTF en Vivo",
        sub: "Aplicación práctica con reloj visible",
      },
    ],
  },
  "taller-2-web": {
    badge: "TALLER 02 · WEB",
    title: "WEB CTF",
    highlight: "SPEED & EXPLOITATION",
    date: "04/06/2026",
    modalidad: "Presencial · Laboratorio",
    alcance: "Abierto a todo público",
    tipoAcm: "Workshop (Taller Práctico)",
    asistencia: "~10 personas",
    countdown: [
      ["47", "Días"],
      ["00", "Hrs"],
      ["00", "Min"],
      ["00", "Seg"],
    ],
    desc: [
      "Resolución rápida de retos web tipo CTF: SQLi, XSS, IDOR, File Inclusion y uso ofensivo de Burp Suite.",
      "El foco está en la velocidad: identificar vector, explotar y extraer flag en el menor tiempo posible.",
    ],
    feature1: {
      icon: "bug_report",
      title: "OWASP Speed Run",
      desc: "Patrones para reconocer las vulnerabilidades más comunes en menos de 30 segundos.",
    },
    feature2: {
      icon: "construction",
      title: "Burp Suite Ofensivo",
      desc: "Configuración rápida, intercepción y modificación de requests para acelerar la explotación.",
    },
    agenda: [
      {
        time: "09:00",
        title: "SQLi & XSS Express",
        sub: "Detección y explotación rápida",
      },
      { time: "10:30", title: "IDOR & File Inclusion", sub: "Casos prácticos" },
      { time: "12:00", title: "Burp Suite Ofensivo", sub: "Workflow táctico" },
      {
        time: "13:30",
        title: "Mini CTF Web",
        sub: "Resolución bajo cronómetro",
      },
    ],
  },
  "taller-3-pwn": {
    badge: "TALLER 03 · PWN",
    title: "PWN &",
    highlight: "PRIVESC",
    date: "02/07/2026",
    modalidad: "Presencial · Laboratorio",
    alcance: "Abierto a todo público",
    tipoAcm: "Workshop (Taller Práctico)",
    asistencia: "~10 personas",
    countdown: [
      ["75", "Días"],
      ["00", "Hrs"],
      ["00", "Min"],
      ["00", "Seg"],
    ],
    desc: [
      "Entrenamiento práctico en enumeración express, privilege escalation y pwn básico con binarios simples.",
      "Nivel intermedio. Se requieren conocimientos de los talleres 1 y 2 — el ritmo es exigente.",
    ],
    feature1: {
      icon: "shield_lock",
      title: "PrivEsc Linux",
      desc: "SUID, capabilities, cron jobs vulnerables y rutas de escalamiento más comunes.",
    },
    feature2: {
      icon: "memory",
      title: "Pwn Básico",
      desc: "Buffer overflow simple, stack mecánica básica y explotación guiada de binarios.",
    },
    agenda: [
      { time: "09:00", title: "Enumeración Express", sub: "Linpeas + manual" },
      { time: "10:30", title: "Vectores PrivEsc", sub: "Casos reales" },
      { time: "12:00", title: "Pwn Básico", sub: "Explotación guiada" },
      { time: "13:30", title: "Reto Final", sub: "Cadena de explotación" },
    ],
  },
  "taller-4-crypto": {
    badge: "TALLER 04 · CRYPTO+FORENSICS+OSINT",
    title: "NO ABANDONES",
    highlight: "EL RETO",
    date: "20/08/2026",
    modalidad: "Presencial · Laboratorio",
    alcance: "Abierto a todo público",
    tipoAcm: "Workshop (Taller Práctico)",
    asistencia: "~10 personas",
    countdown: [
      ["124", "Días"],
      ["00", "Hrs"],
      ["00", "Min"],
      ["00", "Seg"],
    ],
    desc: [
      "Taller orientado a no abandonar retos complejos: criptografía básica, análisis forense y OSINT en CTFs tipo Jeopardy.",
      "Casos prácticos reales, técnicas para no quedarse trabado y bibliotecas de patrones para reconocer cifrados comunes.",
    ],
    feature1: {
      icon: "lock_open",
      title: "Crypto Básico",
      desc: "XOR, RSA pequeño, cifrados clásicos y reconocimiento de formato.",
    },
    feature2: {
      icon: "search",
      title: "Forense + OSINT",
      desc: "Análisis de imágenes, metadatos, logs simples e inteligencia de fuentes abiertas.",
    },
    agenda: [
      { time: "09:00", title: "Crypto Básico", sub: "Cifrados clásicos y XOR" },
      { time: "10:30", title: "Forense Express", sub: "Imágenes y metadatos" },
      { time: "12:00", title: "OSINT en CTF", sub: "Pivoteo de información" },
      {
        time: "13:30",
        title: "Mix Jeopardy",
        sub: "Retos combinados sin pista",
      },
    ],
  },
  "taller-5-scrim": {
    badge: "SCRIM · COMPETENCIA",
    title: "SCRIM",
    highlight: "DE CTF",
    date: "24/09/2026",
    modalidad: "Presencial",
    alcance: "Abierto a todo público (incluye equipos externos)",
    tipoAcm: "Student Competitions",
    asistencia: "~15 personas",
    countdown: [
      ["159", "Días"],
      ["00", "Hrs"],
      ["00", "Min"],
      ["00", "Seg"],
    ],
    desc: [
      "Simulación real de CTF con equipos fijos, reloj visible y condiciones competitivas.",
      "Invitamos equipos externos para escalar la dificultad y simular un entorno de competencia universitaria nacional.",
    ],
    feature1: {
      icon: "groups",
      title: "Equipos Fijos",
      desc: "Conformados con anticipación, mismo equipo durante toda la sesión.",
    },
    feature2: {
      icon: "schedule",
      title: "Reloj Visible",
      desc: "Cronómetro a la vista de todos. Bonus por velocidad de resolución.",
    },
    agenda: [
      { time: "09:00", title: "Briefing & Reglas", sub: "Conformación final" },
      { time: "09:30", title: "Inicio del Scrim", sub: "Reloj corre" },
      { time: "13:00", title: "Cierre & Ranking", sub: "Resultados parciales" },
      { time: "13:30", title: "Debrief Técnico", sub: "Writeups breves" },
    ],
  },
  "ctf-interno": {
    badge: "CTF INTERNO 2026",
    title: "CTF",
    highlight: "INTERNO ACM",
    date: "22/10/2026",
    modalidad: "Presencial",
    alcance: "Abierto a todo público",
    tipoAcm: "Student Competitions",
    asistencia: "~20 personas",
    countdown: [
      ["187", "Días"],
      ["00", "Hrs"],
      ["00", "Min"],
      ["00", "Seg"],
    ],
    desc: [
      "Competencia interna tipo Jeopardy para detección de talento, ranking y evaluación técnica del comité.",
      "Writeups obligatorios al cierre. Los mejores entran al pool de representantes para CTFs nacionales.",
    ],
    feature1: {
      icon: "trophy",
      title: "Detección de Talento",
      desc: "Identificamos a los miembros que entrarán al pool competitivo del comité.",
    },
    feature2: {
      icon: "edit_note",
      title: "Writeups Obligatorios",
      desc: "Documentar la solución es parte del puntaje. Cultura de conocimiento compartido.",
    },
    agenda: [
      { time: "09:00", title: "Apertura del CTF", sub: "Plataforma online" },
      { time: "09:15", title: "Categorías Liberadas", sub: "Web, Pwn, Crypto, Forensics, OSINT" },
      { time: "16:00", title: "Cierre & Submit", sub: "Última hora para flags" },
      { time: "16:30", title: "Premiación + Writeups", sub: "Entrega obligatoria" },
    ],
  },
};

const fallback: Detalle = {
  badge: "EVENTO INTERNO 2026",
  title: "EVENTO",
  highlight: "DEL COMITÉ",
  date: "—",
  modalidad: "Presencial",
  alcance: "Solo miembros del comité",
  tipoAcm: "Reunión Interna",
  asistencia: "Comité",
  countdown: [
    ["00", "Días"],
    ["00", "Hrs"],
    ["00", "Min"],
    ["00", "Seg"],
  ],
  desc: [
    "Actividad interna del Comité de Ciberseguridad ACM UNSA, parte del plan de trabajo de la gestión 2026.",
    "Espacio reservado para coordinación operativa, integración del equipo o evaluación de avances.",
  ],
  feature1: {
    icon: "groups",
    title: "Coordinación Interna",
    desc: "Sincronización del equipo, ajustes al plan y feedback técnico.",
  },
  feature2: {
    icon: "fact_check",
    title: "Operación del Plan",
    desc: "Mantener el calendario alineado con los objetivos de la gestión 2026.",
  },
  agenda: [
    { time: "—", title: "Agenda interna", sub: "Definida por la directiva" },
  ],
};

export default function EventoDetalle() {
  const { id } = useParams();
  const d = (id && detalles[id]) || fallback;

  return (
    <main className="max-w-[1440px] mx-auto px-8 py-12">
      <Link
        to="/eventos"
        className="inline-flex items-center gap-2 font-mono text-xs text-on-surface-variant hover:text-primary transition-colors mb-8 uppercase tracking-widest"
      >
        <span className="material-symbols-outlined text-base">arrow_back</span>
        Volver a Eventos
      </Link>

      {/* Hero */}
      <header className="relative mb-16">
        <div className="aspect-[21/9] w-full rounded-xl overflow-hidden relative group">
          <img
            alt={d.title}
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCQXV8o-4N0h2ZyjU4LL8HlpHxtLnNOExsrF4N_YuS9Lowoo2vUHcYl6JFOGZXmHmM-8mxkuWuc5BmTsdzDXXz9zT40cGUjdLrlQWIHRB1H3Ar8MQgN3B4NsBr_R5CV4ne0wUzqh5xTbJRpm5U5S8jVCG-QKtg8pOW8TVQat4TG53xqzUahLS_7zQ82Y74JTWR5nCYHVuPAY2MuzZRnJV2TwZqXyGYiYvhjNitgoHXIz5BmqXDm9vGjmVXkxvuCb1T9fnlhXaDWEA"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/40 to-transparent"></div>
          <div className="absolute bottom-12 left-12 right-12 flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="max-w-4xl">
              <span className="inline-block px-4 py-1 glass-card rounded-full text-primary font-mono text-sm font-bold mb-6 tracking-wider">
                {d.badge}
              </span>
              <h1 className="font-headline text-[3.5rem] md:text-[6rem] leading-[1] font-bold text-white tracking-tighter">
                {d.title} <br />
                <span className="kinetic-gradient-text">{d.highlight}</span>
              </h1>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <article className="lg:col-span-8">
          <div className="space-y-12">
            <section>
              <h2 className="font-headline text-3xl font-bold mb-8 text-on-surface">
                Sobre el Evento
              </h2>
              <div className="font-body text-lg leading-relaxed text-on-surface space-y-6 max-w-3xl">
                {d.desc.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[d.feature1, d.feature2].map((f) => (
                <div
                  key={f.title}
                  className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/20"
                >
                  <span
                    className="material-symbols-outlined text-primary text-4xl mb-4 block"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {f.icon}
                  </span>
                  <h3 className="font-headline text-xl font-bold mb-3">
                    {f.title}
                  </h3>
                  <p className="text-on-surface-variant font-body">{f.desc}</p>
                </div>
              ))}
            </section>

            <section className="py-12 border-t border-outline-variant/20">
              <h2 className="font-headline text-2xl font-bold mb-8 text-on-surface">
                Agenda
              </h2>
              <div className="space-y-4">
                {d.agenda.map((a) => (
                  <div
                    key={a.time + a.title}
                    className="flex items-center justify-between p-6 bg-white rounded-xl shadow-sm"
                  >
                    <div className="flex items-center gap-6">
                      <span className="font-mono text-primary font-bold w-16">
                        {a.time}
                      </span>
                      <div>
                        <h4 className="font-bold text-on-surface">{a.title}</h4>
                        <p className="text-sm text-on-surface-variant">
                          {a.sub}
                        </p>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-outline">
                      chevron_right
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </article>

        <aside className="lg:col-span-4 space-y-8">
          <div className="bg-inverse-surface text-white p-8 rounded-xl shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <span className="material-symbols-outlined text-9xl">timer</span>
            </div>
            <h3 className="font-headline text-sm font-bold uppercase tracking-widest mb-6 text-indigo-400">
              Inicia en
            </h3>
            <div className="grid grid-cols-4 gap-2 font-mono">
              {d.countdown.map(([n, l]) => (
                <div key={l} className="text-center">
                  <div className="text-3xl font-bold">{n}</div>
                  <div className="text-[10px] uppercase opacity-50">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-[0px_20px_40px_rgba(11,30,63,0.06)] border border-slate-100/50">
            <h3 className="font-headline text-xl font-bold mb-2">Registro</h3>
            <p className="text-on-surface-variant text-sm mb-8 font-body leading-relaxed">
              Reserva tu cupo. Plazas limitadas — los talleres prácticos
              admiten ~10 personas por sesión.
            </p>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block font-label text-[10px] uppercase font-bold tracking-widest text-outline mb-2">
                  Nombre Completo
                </label>
                <input
                  className="w-full bg-surface-container-low border-none rounded-lg p-4 font-body focus:ring-2 focus:ring-primary/50"
                  placeholder="Ej. Juan Pérez"
                  type="text"
                />
              </div>
              <div>
                <label className="block font-label text-[10px] uppercase font-bold tracking-widest text-outline mb-2">
                  Email Institucional
                </label>
                <input
                  className="w-full bg-surface-container-low border-none rounded-lg p-4 font-body focus:ring-2 focus:ring-primary/50"
                  placeholder="usuario@unsa.edu.pe"
                  type="email"
                />
              </div>
              <button className="w-full kinetic-gradient text-on-primary font-label text-xs uppercase font-bold tracking-widest py-5 rounded-lg shadow-lg hover:shadow-indigo-500/20 transition-all mt-4">
                RESERVAR MI CUPO
              </button>
            </form>
            <p className="text-[10px] text-center text-outline-variant mt-6 uppercase tracking-tight">
              Comité de Ciberseguridad ACM UNSA · Gestión 2026
            </p>
          </div>

          <div className="bg-surface-container p-6 rounded-xl space-y-4">
            <div className="flex justify-between items-center border-b border-outline-variant/30 pb-3">
              <span className="font-mono text-xs text-on-surface-variant">
                FECHA:
              </span>
              <span className="font-mono text-xs text-primary font-bold">
                {d.date}
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-outline-variant/30 pb-3">
              <span className="font-mono text-xs text-on-surface-variant">
                MODALIDAD:
              </span>
              <span className="font-mono text-xs text-on-surface font-bold">
                {d.modalidad}
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-outline-variant/30 pb-3">
              <span className="font-mono text-xs text-on-surface-variant">
                ALCANCE:
              </span>
              <span className="font-mono text-[10px] text-on-surface font-bold text-right uppercase max-w-[60%]">
                {d.alcance}
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-outline-variant/30 pb-3">
              <span className="font-mono text-xs text-on-surface-variant">
                TIPO_ACM:
              </span>
              <span className="font-mono text-[10px] text-on-surface font-bold text-right uppercase max-w-[60%]">
                {d.tipoAcm}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-mono text-xs text-on-surface-variant">
                ASIST_EST:
              </span>
              <span className="font-mono text-xs text-on-surface font-bold uppercase">
                {d.asistencia}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
