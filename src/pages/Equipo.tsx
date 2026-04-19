const directiva = [
  {
    name: "Cristhian Luis Taipe Huanca",
    role: "Responsable del Comité",
    handle: "@responsable",
    code: "01",
    specialty: "Lead · Strategy",
    bio: "Responsable del Comité de Ciberseguridad ACM 2026. Lidera la dirección técnica y estratégica del semillero de pentesters e investigadores.",
    icons: ["hub", "terminal", "alternate_email"],
    img: "/team/cristhian.png",
  },
  {
    name: "Rodrigo Estefanero Palma",
    role: "Vicepresidente",
    handle: "@vicepresidente",
    code: "02",
    specialty: "Operations · Workshops",
    bio: "Vicepresidente del Comité. Coordina la operación de talleres, asegura el rigor técnico y el cumplimiento del calendario 2026.",
    icons: ["security", "analytics", "alternate_email"],
    img: "/team/rodrigo.png",
  },
  {
    name: "Paul Andree Cari Lipe",
    role: "Secretario",
    handle: "@secretario",
    code: "03",
    specialty: "Docs · Writeups",
    bio: "Secretario del Comité. Documenta el avance de la gestión, ranking del CTF interno y archivo de writeups del equipo.",
    icons: ["description", "groups", "alternate_email"],
    img: "/team/paul.png",
  },
];

const alumni = [
  {
    name: "Miembros 2025",
    role: "Generación Fundadora",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXkaxjF3Fc38VvFB1Qk9ir8psJIr_XnsdRLVQqh_ZcJ4QPQXbn7bJcPWU4Bc5c2_1E9scQ4PfWsFVrxYRLKI-PFajLLtcLolrCYB2Bcuq0YEFsp2e6RxpcSJKlHR6tk--bS2HO3b2BhVJPJK1ojFFFxcLF_dVJZKDT3sZz0_Wa7d71KenY80b10oBTYCTVuUBryr5bCsl7TgQ9-uQRlO_4G974v1AHP7VMdT7bx56U5gEPXgjMbQwFUYVoJARyqsqtfxl4qZ3ZztQ",
  },
  {
    name: "Mentores Externos",
    role: "Pentesters · Industria PE",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdI4ebqdq1vAgcI9VgmDhGAqMtzxcFwJE0RpRF-vPO0AHO1caBUvBaVO6g0s9liGEBbvgJ5bM71kxylcTijbu40qsd3BEH0b40UN7P64Mkocc_ZOHMfwCpPKmcmjYVzM05uxRB6JtH71G7tZ-xhy2lWUmoA_WeN1LPeQIvUMakbA4pFbhiiTo2m-3-W6JWd1pxKMfgzEp9xxlNN_hpw4rbedS9yq_bBxoRdnYixJA0hLDhr9zmxLfGzzHjyVPojy966KvXHiT_G_w",
  },
  {
    name: "Comunidad ACM UNSA",
    role: "Capítulo Estudiantil",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAaIpnD64F8CibPXYYDtCG8HYwHY8o83TjyUZiEbYXdgpBnntymiZ1pBla4OAM-UqFMkruMJw4UoQj3fKoHlJNPID4AYqNYBNL1eZrBvbzXjenBMFDq7zzbvphKoR2c7noDdMOlnA22MtVcHafKUu7zOBpq58V24w6M2SN3dGRwo6MQdEVLzW6rdmPUDIufE-H49xUHJRKEq5gNnyPsPgOnQvGk2DJxiOsZIFSN4Z887QbpNJMNtOeGJn3O8Tz0qYmNkSNwUNCSr8A",
  },
  {
    name: "Equipos Externos CTF",
    role: "Invitados al Scrim 24/09",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBiJANQ7qMxt97k7DPHdiY-haUIPLMpXqInhgMauWYLgPdfzsO-V_u70gEbDv-b5YijV-Qig69i2D_xQGj0EXNubp7xsYmKtTZCL8j5neDHPYVD4nrXopV5W_wzk3IsHqgF6Zc5dsNVn5LpUatXHUXVndn3zbaIDSRPVuOXWKWGO5BT1BQ3rWNocp8ApsNf3jhqogZxVr_LI_wVaZNaTdyQaCNnT4YFuxY-i7X9d8CTTGqVHEMJcYPbKhGObR9WsyeemBjh0GQlHwU",
  },
];

export default function Equipo() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-surface-container-lowest pt-24 pb-20 px-8">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
            <h1 className="text-[3.5rem] md:text-[7rem] font-headline font-bold leading-[0.9] tracking-[-0.03em] max-w-4xl">
              El equipo detrás <br /> del{" "}
              <span className="kinetic-gradient-text">Comité</span>.
            </h1>
            <div className="md:max-w-xs space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-primary font-medium">
                GESTIÓN 2026 · OPERATIVO
              </span>
              <p className="text-on-surface-variant font-body leading-relaxed">
                Tres responsables conducen la dirección del Comité de
                Ciberseguridad ACM UNSA durante la gestión 2026.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Directiva — Editorial Showcase */}
      <section className="relative bg-inverse-surface py-32 px-8 overflow-hidden">
        {/* Decorative gradient blobs */}
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] kinetic-gradient rounded-full blur-[140px] opacity-20 pointer-events-none"></div>
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] kinetic-gradient rounded-full blur-[140px] opacity-15 pointer-events-none"></div>

        <div className="relative max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div>
              <span className="text-indigo-400 font-mono text-xs tracking-[0.3em] uppercase block mb-6">
                01 / Junta Directiva 2026
              </span>
              <h2 className="text-5xl md:text-7xl font-headline font-bold tracking-tighter text-white leading-[0.95]">
                Liderazgo <br />
                <span className="kinetic-gradient-text">Estratégico</span>
              </h2>
            </div>
            <p className="md:max-w-sm text-white/60 text-lg leading-relaxed">
              Tres centinelas conducen el rumbo del Comité durante esta
              gestión. Operaciones, estrategia y memoria del equipo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {directiva.map((m) => (
              <article
                key={m.name}
                className="group relative flex flex-col"
              >
                {/* Portrait card */}
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-black/30 border border-white/10 group-hover:border-white/30 transition-colors">
                  {/* Code chip top-left */}
                  <div className="absolute top-5 left-5 z-20 px-3 py-1 rounded-full glass-card text-primary font-mono text-[10px] font-bold tracking-widest">
                    SENTINEL_{m.code}
                  </div>

                  {/* Portrait */}
                  <img
                    alt={m.name}
                    src={m.img}
                    className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Bottom gradient overlay */}
                  <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-inverse-surface via-inverse-surface/80 to-transparent"></div>

                  {/* Name + role overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-6 z-10">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-indigo-400 mb-2">
                      {m.specialty}
                    </p>
                    <h3 className="font-headline text-2xl lg:text-3xl font-bold text-white leading-tight tracking-tight">
                      {m.name}
                    </h3>
                    <p className="text-white/70 text-sm mt-2 font-medium">
                      {m.role}
                    </p>
                  </div>

                  {/* Kinetic accent bar */}
                  <div className="absolute bottom-0 inset-x-0 h-1 kinetic-gradient origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                </div>

                {/* Bio block under card */}
                <div className="mt-6 px-1">
                  <p className="font-mono text-[10px] text-indigo-400 mb-3 tracking-widest">
                    {m.handle}
                  </p>
                  <p className="text-white/70 text-sm leading-relaxed mb-6">
                    {m.bio}
                  </p>
                  <div className="pt-6 border-t border-white/10 flex gap-5">
                    {m.icons.map((i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined text-white/40 hover:text-white transition-colors cursor-pointer text-lg"
                      >
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Alumni */}
      <section className="bg-surface-container-lowest py-32 px-8 overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-20 gap-8">
            <div>
              <span className="text-secondary font-mono text-sm tracking-widest uppercase">
                02 / Trayectoria
              </span>
              <h2 className="text-5xl font-headline font-bold mt-4 tracking-tight">
                Comunidad y Aliados
              </h2>
            </div>
            <p className="md:max-w-md text-on-surface-variant">
              Miembros del comité, mentores externos y equipos invitados que
              hacen posible cada taller, scrim y CTF de la gestión 2026.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {alumni.map((a) => (
              <div
                key={a.name}
                className="p-6 rounded-xl bg-surface-container flex flex-col items-center text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-surface-container-high overflow-hidden">
                  <img
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                    src={a.img}
                    alt={a.name}
                  />
                </div>
                <div>
                  <p className="font-headline font-bold text-lg">{a.name}</p>
                  <p className="font-mono text-[10px] uppercase text-secondary">
                    {a.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
