import { useState } from "react";
import { Link } from "react-router-dom";

const filters = [
  "Todos",
  "Talleres",
  "Competencias",
  "Reuniones",
  "Abiertos al Público",
] as const;
type Filter = (typeof filters)[number];

type Evento = {
  id: string;
  date: string;
  fullDate: string;
  location: string;
  locationIcon: "location_on" | "videocam";
  title: string;
  desc: string;
  access: string;
  cta: string;
  ctaIcon: "arrow_forward" | "lock" | "group";
  category: "Talleres" | "Competencias" | "Reuniones";
  publico: boolean;
  tipoAcm: string;
  asistencia: number | null;
  img: string;
};

const eventos: Evento[] = [
  {
    id: "kickoff",
    date: "09 ABR, 2026",
    fullDate: "09/04/2026",
    location: "ACM UNSA · Presencial",
    locationIcon: "location_on",
    title: "Kickoff e Inicio de Actividades",
    desc: "Apertura oficial del comité. Presentación de la directiva, plan anual y primera sincronización del equipo técnico 2026.",
    access: "SOLO MIEMBROS",
    cta: "VER DETALLE",
    ctaIcon: "lock",
    category: "Reuniones",
    publico: false,
    tipoAcm: "Reunión Interna",
    asistencia: null,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCQXV8o-4N0h2ZyjU4LL8HlpHxtLnNOExsrF4N_YuS9Lowoo2vUHcYl6JFOGZXmHmM-8mxkuWuc5BmTsdzDXXz9zT40cGUjdLrlQWIHRB1H3Ar8MQgN3B4NsBr_R5CV4ne0wUzqh5xTbJRpm5U5S8jVCG-QKtg8pOW8TVQat4TG53xqzUahLS_7zQ82Y74JTWR5nCYHVuPAY2MuzZRnJV2TwZqXyGYiYvhjNitgoHXIz5BmqXDm9vGjmVXkxvuCb1T9fnlhXaDWEA",
  },
  {
    id: "integracion-inicial",
    date: "09 ABR, 2026",
    fullDate: "09/04/2026",
    location: "ACM UNSA · Presencial",
    locationIcon: "location_on",
    title: "Reunión de Integración Inicial",
    desc: "Dinámica de bienvenida y conformación de subgrupos por especialización para arrancar la gestión.",
    access: "SOLO MIEMBROS",
    cta: "VER DETALLE",
    ctaIcon: "lock",
    category: "Reuniones",
    publico: false,
    tipoAcm: "Reunión Interna",
    asistencia: null,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfD46od9TkZJh6A4ZhfGC1IOWr7GQLtlgWAPWSjns83CMBgHdma914_ZCWNc6d7uXztgte96PTiyoh9Sz9-tbnfciBA1X20_R-E_kazNDXtFkFsi17beurQ-SMWCR1gWn5GmejJMA-IS0egvIUXakZ9qbGEv1zC9CKOQ4NEQV-SlAMD6lfM8gDiPdK2cJKGztNjK67mnh_NG7oeHowwm9VjWrtgIsOJjebV01bHDQkz2tp8NupmN1spanJvIjdbwvrGqdGKWnxuzY",
  },
  {
    id: "roadmap",
    date: "14 MAY, 2026",
    fullDate: "14/05/2026",
    location: "ACM UNSA · Presencial",
    locationIcon: "location_on",
    title: "Roadmap del Comité",
    desc: "Presentación pública del plan 2026: objetivos, calendario de talleres y oportunidades de incorporación al comité.",
    access: "FREE ACCESS",
    cta: "REGISTRARSE",
    ctaIcon: "arrow_forward",
    category: "Reuniones",
    publico: true,
    tipoAcm: "Sesión Abierta",
    asistencia: null,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcSuVHNYs5T0B5rpHGg31weBLqJczZfGwVumR69VVlT6yKLqLpJ25JB_nzDXjze37C0mDLEQQO_esqrtgLu8TVrboXQ2--vUK9DbN6H6JhDJnXHVS0jbROSqhuar8hZExKHY-LCmtMYILAfqZ7LWn5Ny7YrCyxUH4KHTncZZivnwfBpH3MflPbjYBCywLY4NWTyLKi7VwhtZij8u9jIbAw9-krck9sshqxkVvH0UBRZ0bCVNQREHj7SVj_kgGbrDV8gmhQvWidNwA",
  },
  {
    id: "taller-1-core-skills",
    date: "07 MAY, 2026",
    fullDate: "07/05/2026",
    location: "Laboratorio · Presencial",
    locationIcon: "location_on",
    title: "Taller 1 — Core Skills para CTF",
    desc: "Taller 100% práctico: Linux para CTF, recon rápido, bash y python básico, cerrando con un mini CTF en vivo.",
    access: "FREE ACCESS",
    cta: "REGISTRARSE",
    ctaIcon: "arrow_forward",
    category: "Talleres",
    publico: true,
    tipoAcm: "Workshop (Taller Práctico)",
    asistencia: 10,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvmwYw0TSoEVcQmAXIHnfZvMug_JEoTBJJ5wHpJjb8RprF5G4kgmEMGUu1Z18BH9ddjDLkC_O2xbaNKFsb_-H-jpDEcZYXV3_gXdHxXdEP4BVcDJNUF7uMOzJJB_pRHYw_Uhqeqoz7acw43coBmh9Q00cNHa4lA17GPo0YateTO0u18bBTQYhd6SN5LWaB4ynWrLBBEUlMSDZDALb5-mom5kfe1wfODSHUj067toC7Q_mZQ0-1n6_qEz9lidjLwBjZGzcdswIuVc8",
  },
  {
    id: "taller-2-web",
    date: "04 JUN, 2026",
    fullDate: "04/06/2026",
    location: "Laboratorio · Presencial",
    locationIcon: "location_on",
    title: "Taller 2 — Web CTF: Speed & Exploitation",
    desc: "Resolución rápida de retos web: SQLi, XSS, IDOR, File Inclusion y uso ofensivo de Burp Suite.",
    access: "FREE ACCESS",
    cta: "REGISTRARSE",
    ctaIcon: "arrow_forward",
    category: "Talleres",
    publico: true,
    tipoAcm: "Workshop (Taller Práctico)",
    asistencia: 10,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0MBWpSwxpfg4Z3gi9j-W7n3N45YxBYrUiGXHXEh6uPhPwBaEwlRlyrPCIad6eiwjYy1ZMx61coVca_itaZ6xhityd7Yq-pvuHSnhfuW66MVYqX8HEwUaW1RYFRsuq3nYv6Izsalt8qEHIH6cpUrn6Y3YVSHcURHamK_BGhDw_AVgBPDr7qP8pgDZXIsDxfqp-fjec-dAh0Se3twlh8ek23Sp9LTO735O5dHc_Diub7fwuQSZqbDW4l4d1zGS4jF4BAXopF30HmWo",
  },
  {
    id: "integracion-media",
    date: "18 JUN, 2026",
    fullDate: "18/06/2026",
    location: "ACM UNSA · Presencial",
    locationIcon: "location_on",
    title: "Reunión de Integración Media",
    desc: "Punto de control intermedio: revisión de avances, ajuste de equipos y feedback técnico.",
    access: "SOLO MIEMBROS",
    cta: "VER DETALLE",
    ctaIcon: "lock",
    category: "Reuniones",
    publico: false,
    tipoAcm: "Reunión Interna",
    asistencia: null,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBE_b03kJ-sc_o2k0sQRKPMLMMpUjHOm0h46iVhxhB7nhOB1jIVycIyQAf4dEjm8r-GA9uO1xWOeaq9kP5S8MbkB2eYilr7QU0MhY4ZJkblFoeRG4KgqGzOKb3Xrs4q4YqBPAiA8qc31NIrpjTBkLuXGYrYX-47boNEAm3ZWP5Z7N5W9rBa18ksELv0TfOhHMV7ch8tdO12f0YhxL4AApTo1dNDUpTgZcsRYupidDx5mdX0wGJYR5s0BUyAC92LAHWtx9gawWtNiJo",
  },
  {
    id: "taller-3-pwn",
    date: "02 JUL, 2026",
    fullDate: "02/07/2026",
    location: "Laboratorio · Presencial",
    locationIcon: "location_on",
    title: "Taller 3 — Pwn & PrivEsc para CTF",
    desc: "Entrenamiento práctico en enumeración express, escalamiento de privilegios y pwn básico con binarios simples.",
    access: "FREE ACCESS",
    cta: "REGISTRARSE",
    ctaIcon: "arrow_forward",
    category: "Talleres",
    publico: true,
    tipoAcm: "Workshop (Taller Práctico)",
    asistencia: 10,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfD46od9TkZJh6A4ZhfGC1IOWr7GQLtlgWAPWSjns83CMBgHdma914_ZCWNc6d7uXztgte96PTiyoh9Sz9-tbnfciBA1X20_R-E_kazNDXtFkFsi17beurQ-SMWCR1gWn5GmejJMA-IS0egvIUXakZ9qbGEv1zC9CKOQ4NEQV-SlAMD6lfM8gDiPdK2cJKGztNjK67mnh_NG7oeHowwm9VjWrtgIsOJjebV01bHDQkz2tp8NupmN1spanJvIjdbwvrGqdGKWnxuzY",
  },
  {
    id: "taller-4-crypto",
    date: "20 AGO, 2026",
    fullDate: "20/08/2026",
    location: "Laboratorio · Presencial",
    locationIcon: "location_on",
    title: "Taller 4 — Crypto, Forensics y OSINT",
    desc: "Taller orientado a no abandonar retos complejos: criptografía básica, análisis forense y OSINT en CTFs tipo Jeopardy.",
    access: "FREE ACCESS",
    cta: "REGISTRARSE",
    ctaIcon: "arrow_forward",
    category: "Talleres",
    publico: true,
    tipoAcm: "Workshop (Taller Práctico)",
    asistencia: 10,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvmwYw0TSoEVcQmAXIHnfZvMug_JEoTBJJ5wHpJjb8RprF5G4kgmEMGUu1Z18BH9ddjDLkC_O2xbaNKFsb_-H-jpDEcZYXV3_gXdHxXdEP4BVcDJNUF7uMOzJJB_pRHYw_Uhqeqoz7acw43coBmh9Q00cNHa4lA17GPo0YateTO0u18bBTQYhd6SN5LWaB4ynWrLBBEUlMSDZDALb5-mom5kfe1wfODSHUj067toC7Q_mZQ0-1n6_qEz9lidjLwBjZGzcdswIuVc8",
  },
  {
    id: "taller-5-scrim",
    date: "24 SEP, 2026",
    fullDate: "24/09/2026",
    location: "ACM UNSA · Presencial",
    locationIcon: "location_on",
    title: "Taller 5 — Scrim de CTF",
    desc: "Simulación real de CTF con equipos fijos, reloj visible y condiciones competitivas. Invitación a equipos externos.",
    access: "FREE ACCESS",
    cta: "PARTICIPAR",
    ctaIcon: "group",
    category: "Competencias",
    publico: true,
    tipoAcm: "Student Competitions",
    asistencia: 15,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0MBWpSwxpfg4Z3gi9j-W7n3N45YxBYrUiGXHXEh6uPhPwBaEwlRlyrPCIad6eiwjYy1ZMx61coVca_itaZ6xhityd7Yq-pvuHSnhfuW66MVYqX8HEwUaW1RYFRsuq3nYv6Izsalt8qEHIH6cpUrn6Y3YVSHcURHamK_BGhDw_AVgBPDr7qP8pgDZXIsDxfqp-fjec-dAh0Se3twlh8ek23Sp9LTO735O5dHc_Diub7fwuQSZqbDW4l4d1zGS4jF4BAXopF30HmWo",
  },
  {
    id: "ctf-interno",
    date: "22 OCT, 2026",
    fullDate: "22/10/2026",
    location: "ACM UNSA · Presencial",
    locationIcon: "location_on",
    title: "CTF Interno ACM Ciberseguridad",
    desc: "Competencia interna tipo Jeopardy para detección de talento, ranking y evaluación técnica. Writeups obligatorios.",
    access: "FREE ACCESS",
    cta: "PARTICIPAR",
    ctaIcon: "group",
    category: "Competencias",
    publico: true,
    tipoAcm: "Student Competitions",
    asistencia: 20,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBE_b03kJ-sc_o2k0sQRKPMLMMpUjHOm0h46iVhxhB7nhOB1jIVycIyQAf4dEjm8r-GA9uO1xWOeaq9kP5S8MbkB2eYilr7QU0MhY4ZJkblFoeRG4KgqGzOKb3Xrs4q4YqBPAiA8qc31NIrpjTBkLuXGYrYX-47boNEAm3ZWP5Z7N5W9rBa18ksELv0TfOhHMV7ch8tdO12f0YhxL4AApTo1dNDUpTgZcsRYupidDx5mdX0wGJYR5s0BUyAC92LAHWtx9gawWtNiJo",
  },
  {
    id: "integracion-final",
    date: "19 NOV, 2026",
    fullDate: "19/11/2026",
    location: "ACM UNSA · Presencial",
    locationIcon: "location_on",
    title: "Reunión de Integración Final",
    desc: "Reunión de cierre de actividades operativas: feedback, documentación y proyección a la siguiente gestión.",
    access: "SOLO MIEMBROS",
    cta: "VER DETALLE",
    ctaIcon: "lock",
    category: "Reuniones",
    publico: false,
    tipoAcm: "Reunión Interna",
    asistencia: null,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCQXV8o-4N0h2ZyjU4LL8HlpHxtLnNOExsrF4N_YuS9Lowoo2vUHcYl6JFOGZXmHmM-8mxkuWuc5BmTsdzDXXz9zT40cGUjdLrlQWIHRB1H3Ar8MQgN3B4NsBr_R5CV4ne0wUzqh5xTbJRpm5U5S8jVCG-QKtg8pOW8TVQat4TG53xqzUahLS_7zQ82Y74JTWR5nCYHVuPAY2MuzZRnJV2TwZqXyGYiYvhjNitgoHXIz5BmqXDm9vGjmVXkxvuCb1T9fnlhXaDWEA",
  },
  {
    id: "evaluacion-cierre",
    date: "10 DIC, 2026",
    fullDate: "10/12/2026",
    location: "ACM UNSA · Presencial",
    locationIcon: "location_on",
    title: "Evaluación y Cierre de Actividades",
    desc: "Evaluación formal de la gestión 2026, entrega de reconocimientos y cierre del periodo del comité.",
    access: "SOLO MIEMBROS",
    cta: "VER DETALLE",
    ctaIcon: "lock",
    category: "Reuniones",
    publico: false,
    tipoAcm: "Reunión Interna",
    asistencia: null,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcSuVHNYs5T0B5rpHGg31weBLqJczZfGwVumR69VVlT6yKLqLpJ25JB_nzDXjze37C0mDLEQQO_esqrtgLu8TVrboXQ2--vUK9DbN6H6JhDJnXHVS0jbROSqhuar8hZExKHY-LCmtMYILAfqZ7LWn5Ny7YrCyxUH4KHTncZZivnwfBpH3MflPbjYBCywLY4NWTyLKi7VwhtZij8u9jIbAw9-krck9sshqxkVvH0UBRZ0bCVNQREHj7SVj_kgGbrDV8gmhQvWidNwA",
  },
];

export default function Eventos() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const visible = eventos.filter((e) => {
    if (filter === "Todos") return true;
    if (filter === "Abiertos al Público") return e.publico;
    return e.category === filter;
  });

  return (
    <main className="max-w-[1440px] mx-auto px-8 md:px-12 pt-20 pb-32">
      {/* Hero */}
      <section className="mb-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="max-w-3xl">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-secondary mb-4 block">
              Plan de Trabajo · Gestión 2026
            </span>
            <h1 className="font-headline font-bold text-6xl md:text-8xl leading-none tracking-tighter text-on-surface">
              Eventos y <br />
              <span className="kinetic-gradient-text">Workshops</span>
            </h1>
          </div>
          <div className="md:w-1/3 text-right">
            <p className="font-body text-lg text-on-surface-variant leading-relaxed">
              Doce actividades planificadas: cinco talleres prácticos, dos
              competencias CTF y seis reuniones operativas. Aprendizaje real,
              competitivo y disciplinado.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="mb-12">
        <div className="flex flex-wrap gap-3">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-full font-label text-sm font-medium transition-colors ${
                filter === f
                  ? "kinetic-gradient text-white shadow-lg"
                  : "bg-white border border-outline-variant/30 text-on-surface-variant hover:border-primary"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <p className="mt-4 font-mono text-xs text-on-surface-variant">
          {visible.length} de {eventos.length} eventos
        </p>
      </section>

      {/* Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {visible.map((e) => (
          <article
            key={e.id}
            className="group relative bg-surface-container-lowest rounded-xl overflow-hidden border-2 border-transparent transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0px_20px_40px_rgba(11,30,63,0.06)] hover:border-indigo-100"
          >
            <div className="h-1 kinetic-gradient w-full"></div>
            <div className="aspect-video w-full overflow-hidden bg-slate-200">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                src={e.img}
                alt={e.title}
              />
            </div>
            <div className="p-8">
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono text-[11px] text-secondary font-medium tracking-wide">
                  {e.date}
                </span>
                <span className="flex items-center gap-1 text-on-surface-variant">
                  <span className="material-symbols-outlined text-[16px]">
                    {e.locationIcon}
                  </span>
                  <span className="font-label text-xs">{e.location}</span>
                </span>
              </div>
              <h3 className="font-headline font-bold text-[22px] text-on-surface mb-3 leading-tight group-hover:text-primary transition-colors">
                {e.title}
              </h3>
              <p className="text-on-surface-variant text-sm mb-4 line-clamp-2 leading-relaxed">
                {e.desc}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-surface-container-low text-on-surface-variant">
                  {e.tipoAcm}
                </span>
                {e.asistencia && (
                  <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-surface-container-low text-on-surface-variant">
                    ~{e.asistencia} asist.
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                <span className="font-mono text-xs font-semibold text-on-surface">
                  {e.access}
                </span>
                <Link
                  to={`/eventos/${e.id}`}
                  className="flex items-center gap-2 font-label text-xs font-bold text-primary group/btn"
                >
                  {e.cta}
                  <span className="material-symbols-outlined text-sm group-hover/btn:translate-x-1 transition-transform">
                    {e.ctaIcon}
                  </span>
                </Link>
              </div>
            </div>
          </article>
        ))}

        {/* Newsletter editorial card */}
        <article className="lg:col-span-2 flex flex-col md:flex-row bg-inverse-surface rounded-xl overflow-hidden p-1">
          <div className="p-12 flex flex-col justify-center flex-1">
            <h3 className="font-headline font-bold text-3xl text-white mb-4">
              Mantente <span className="kinetic-gradient-text">actualizado.</span>
            </h3>
            <p className="text-slate-400 mb-8 max-w-sm">
              Suscríbete con tu correo institucional para recibir
              recordatorios de cada taller y la convocatoria al CTF interno.
            </p>
            <form
              className="flex gap-2"
              onSubmit={(ev) => ev.preventDefault()}
            >
              <input
                className="bg-slate-900 border-none rounded-lg text-white font-label text-sm py-3 px-4 focus:ring-2 focus:ring-primary w-full"
                placeholder="usuario@unsa.edu.pe"
                type="email"
              />
              <button className="kinetic-gradient text-white px-8 py-3 rounded-lg font-label text-sm font-bold uppercase tracking-wider">
                Unirse
              </button>
            </form>
          </div>
          <div className="hidden md:block w-1/3 relative overflow-hidden bg-slate-800">
            <img
              className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDN43f3Po4l136uvbyKTuQ9jn4LPEv0F_ZAgoyVQOyp2QjLrXSwMlosIqsOb8lUf3-mGGbz7FpswAxEbOpSjSM9gUP4myJa7lU-p0uQoBRGAgY9nqjfjos4Bk8zX_KlvgXqq-rJcUSTK5-xKge0w-QqFyuq4-xjq04OhDhJeQ1AlvKuF51yCOsXmc-kY4MwL5M4Wmt0lx_lHjxWpAnb-Dj3Eg_2N5bvqZdY9z8eTgUy0UHKHoO6k9hWt8anD6tPtns3J9ybd6crj_0"
              alt="matrix"
            />
          </div>
        </article>
      </section>
    </main>
  );
}
