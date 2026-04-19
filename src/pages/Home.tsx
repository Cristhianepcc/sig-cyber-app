import { Link } from "react-router-dom";

const pillars = [
  {
    icon: "terminal",
    title: "Core Skills CTF",
    desc: "Linux para CTF, recon rápido, scripting en bash y python — la base operativa de cualquier centinela ofensivo.",
  },
  {
    icon: "web",
    title: "Web Exploitation",
    desc: "SQLi, XSS, IDOR, File Inclusion y uso ofensivo de Burp Suite. Velocidad y precisión sobre objetivos web.",
  },
  {
    icon: "memory",
    title: "Pwn & PrivEsc",
    desc: "Enumeración express, escalamiento de privilegios y explotación de binarios simples para retos tipo Jeopardy.",
  },
  {
    icon: "lock_open",
    title: "Criptografía",
    desc: "Análisis de algoritmos clásicos y modernos. Resolución de retos matemáticos sin abandonar el desafío.",
  },
  {
    icon: "history",
    title: "Forense & OSINT",
    desc: "Reconstrucción de incidentes a partir de artefactos digitales e inteligencia de fuentes abiertas.",
  },
  {
    icon: "trophy",
    title: "Scrim & CTF",
    desc: "Simulación competitiva con equipos fijos, reloj visible y writeups obligatorios. Mentalidad de torneo.",
  },
];

const leaderboard = [
  { rank: "#01", user: "x_ghost_root", points: "12,450", top: true },
  { rank: "#02", user: "null_pointer", points: "11,820", top: true },
  { rank: "#03", user: "cyber_llama", points: "10,900", top: true },
  { rank: "#04", user: "pwn_master_26", points: "9,150", top: false },
  { rank: "#05", user: "bit_crusher", points: "8,700", top: false },
];

const directiva = [
  {
    name: "Cristhian Taipe",
    role: "Responsable del Comité",
    img: "/team/cristhian.png",
  },
  {
    name: "Rodrigo Estefanero",
    role: "Vicepresidente",
    img: "/team/rodrigo.png",
  },
  {
    name: "Paul Cari",
    role: "Secretario",
    img: "/team/paul.png",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-[921px] flex items-center overflow-hidden bg-inverse-surface blueprint-grid px-8 py-20">
        <div className="absolute -top-[20%] -right-[10%] w-[800px] h-[800px] kinetic-gradient rounded-full blur-[120px] opacity-20 pointer-events-none"></div>
        <div className="relative z-10 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <span className="font-mono text-indigo-400 text-xs tracking-[0.3em] uppercase mb-6 block">
              ACM UNSA · COMITÉ DE CIBERSEGURIDAD · GESTIÓN 2026
            </span>
            <h1 className="text-white font-headline text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tighter mb-8">
              Formamos la próxima <br />
              generación de{" "}
              <span className="kinetic-text">hackers éticos</span> del sur del
              Perú.
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
              Aprendizaje práctico, competitivo y disciplinado. Un semillero de
              futuros pentesters e investigadores formado a través de talleres,
              entrenamientos intensivos y CTFs reales.
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-end">
            <div className="text-right">
              <span className="font-mono text-indigo-400 text-sm tracking-widest uppercase mb-4 block">
                System Status: Operational
              </span>
              <div className="space-y-2">
                <div className="h-1 w-32 bg-surface-container-high/20 ml-auto overflow-hidden">
                  <div className="h-full kinetic-gradient shimmer w-3/4"></div>
                </div>
                <div className="h-1 w-48 bg-surface-container-high/20 ml-auto overflow-hidden">
                  <div className="h-full kinetic-gradient shimmer w-1/2"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Countdown — próximo evento público: Roadmap del Comité 14/05/2026 */}
      <section className="relative z-20 -mt-24 px-8 max-w-[1440px] mx-auto">
        <div className="bg-surface-container-lowest rounded-xl shadow-[0px_20px_40px_rgba(11,30,63,0.06)] p-8 lg:p-12 border border-outline-variant/10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <span className="inline-block px-3 py-1 bg-error-container/10 text-error font-mono text-xs font-bold rounded-full mb-2">
                PRÓXIMO EVENTO ABIERTO
              </span>
              <h2 className="font-headline text-3xl font-bold text-on-surface">
                Roadmap del Comité 2026
              </h2>
              <p className="text-on-surface-variant text-sm mt-2 font-mono">
                14 MAY 2026 · PRESENCIAL · ABIERTO A TODO PÚBLICO
              </p>
            </div>
            <div className="grid grid-cols-4 gap-4 md:gap-8">
              {[
                ["26", "Días"],
                ["12", "Horas"],
                ["48", "Min"],
                ["10", "Seg"],
              ].map(([n, l]) => (
                <div key={l} className="text-center">
                  <div className="font-headline text-4xl font-bold text-primary">
                    {n}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-tighter text-on-surface-variant">
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
            <div className="h-full kinetic-gradient shimmer w-1/4"></div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 px-8 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            ["12", "Eventos en Gestión"],
            ["05", "Talleres Técnicos"],
            ["02", "Competencias CTF"],
            ["100%", "Modalidad Presencial"],
          ].map(([n, l]) => (
            <div key={l} className="space-y-1">
              <div className="font-mono text-5xl font-medium text-primary">
                {n}
              </div>
              <div className="text-on-surface font-semibold text-sm uppercase tracking-wider">
                {l}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pillars */}
      <section className="py-24 px-8 bg-surface-container-low">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-surface mb-6">
                Nuestros Pilares
              </h2>
              <p className="text-on-surface-variant text-lg">
                Seis dominios de entrenamiento intensivo. Cada taller del año
                ataca una de estas dimensiones desde el primer día.
              </p>
            </div>
            <div className="font-mono text-primary text-sm font-medium">
              CORE_COMPETENCIES_2026.sys
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="group bg-surface-container-lowest p-10 rounded-xl hover:shadow-[0px_20px_40px_rgba(11,30,63,0.06)] transition-all"
              >
                <div className="w-16 h-16 rounded-full kinetic-gradient flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-3xl">
                    {p.icon}
                  </span>
                </div>
                <h3 className="font-headline text-2xl font-bold mb-4">
                  {p.title}
                </h3>
                <p className="text-on-surface-variant mb-6">{p.desc}</p>
                <div className="h-px w-12 bg-outline-variant group-hover:w-full transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eventos featured + Leaderboard */}
      <section className="py-24 px-8 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-7">
          <h2 className="font-headline text-4xl font-bold mb-12">
            Próximos Eventos
          </h2>
          <Link
            to="/eventos/roadmap"
            className="relative group rounded-xl overflow-hidden mb-8 aspect-video block"
          >
            <img
              alt="Roadmap del Comité"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcSuVHNYs5T0B5rpHGg31weBLqJczZfGwVumR69VVlT6yKLqLpJ25JB_nzDXjze37C0mDLEQQO_esqrtgLu8TVrboXQ2--vUK9DbN6H6JhDJnXHVS0jbROSqhuar8hZExKHY-LCmtMYILAfqZ7LWn5Ny7YrCyxUH4KHTncZZivnwfBpH3MflPbjYBCywLY4NWTyLKi7VwhtZij8u9jIbAw9-krck9sshqxkVvH0UBRZ0bCVNQREHj7SVj_kgGbrDV8gmhQvWidNwA"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-8">
              <span className="px-4 py-1 bg-primary text-white text-xs font-bold uppercase rounded-full mb-4 inline-block">
                Próximo · Abierto a Todo Público
              </span>
              <h3 className="text-white text-3xl font-headline font-bold mb-2">
                Roadmap del Comité 2026
              </h3>
              <p className="text-white/70">
                14 de Mayo, 2026 · Presencial · ACM UNSA
              </p>
            </div>
          </Link>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              ["MAY", "Taller 1 — Core Skills CTF", "07/05 · Workshop práctico"],
              ["JUN", "Taller 2 — Web Exploitation", "04/06 · Workshop práctico"],
            ].map(([m, t, s]) => (
              <Link
                to="/eventos"
                key={t}
                className="flex gap-4 p-4 rounded-lg bg-surface-container-high/30 border border-outline-variant/10 hover:border-primary/30 transition-colors"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-surface-container-high rounded-lg flex items-center justify-center font-mono font-bold text-primary">
                  {m}
                </div>
                <div>
                  <h4 className="font-bold text-sm">{t}</h4>
                  <p className="text-xs text-on-surface-variant">{s}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/20 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 kinetic-gradient opacity-5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <h2 className="font-headline text-3xl font-bold mb-2">
              Top Hunters
            </h2>
            <p className="text-on-surface-variant text-sm mb-8 font-mono">
              RANKING_PRELIMINAR · ACTUALIZA TRAS CTF INTERNO 22/10
            </p>
            <table className="w-full font-mono text-sm">
              <thead>
                <tr className="text-left text-on-surface-variant border-b border-outline-variant/10">
                  <th className="pb-4 font-medium">Rank</th>
                  <th className="pb-4 font-medium">Username</th>
                  <th className="pb-4 font-medium text-right">Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                {leaderboard.map((row) => (
                  <tr key={row.rank} className="group">
                    <td
                      className={`py-4 ${
                        row.rank === "#01"
                          ? "text-primary font-bold"
                          : row.top
                            ? "text-primary/70"
                            : "text-on-surface-variant"
                      }`}
                    >
                      {row.rank}
                    </td>
                    <td className="py-4 font-semibold">{row.user}</td>
                    <td className="py-4 text-right">{row.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button className="mt-8 w-full py-3 bg-surface-container text-primary font-bold text-xs uppercase tracking-widest rounded-lg hover:bg-primary hover:text-white transition-colors">
              Ver Ranking Completo
            </button>
          </div>
        </div>
      </section>

      {/* Liderazgo — Directiva real 2026 */}
      <section className="py-24 px-8 bg-inverse-surface">
        <div className="max-w-[1440px] mx-auto text-center mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-white mb-4">
            Liderazgo 2026
          </h2>
          <p className="text-white/60">
            Los responsables de impulsar la visión del Comité este año.
          </p>
        </div>
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {directiva.map((m) => (
            <div
              key={m.name}
              className="relative bg-white/5 backdrop-blur-lg p-8 rounded-2xl border border-white/10 group"
            >
              <div className="mb-6 aspect-[3/4] rounded-xl overflow-hidden">
                <img
                  alt={m.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  src={m.img}
                />
              </div>
              <div className="text-center">
                <h4 className="text-white font-headline text-xl font-bold">
                  {m.name}
                </h4>
                <p className="text-indigo-400 font-mono text-xs uppercase tracking-tighter mb-4">
                  {m.role}
                </p>
                <div className="flex justify-center gap-4 text-white/40">
                  <span className="material-symbols-outlined hover:text-white cursor-pointer">
                    alternate_email
                  </span>
                  <span className="material-symbols-outlined hover:text-white cursor-pointer">
                    link
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
