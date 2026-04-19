import { useState } from "react";

const pilares = [
  "Core Skills",
  "Web Exploitation",
  "Pwn & PrivEsc",
  "Crypto",
  "Forensics",
  "OSINT",
];

export default function Unete() {
  const [selected, setSelected] = useState<string>("Core Skills");

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-24 pb-16 px-8 max-w-[1440px] mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <span className="inline-block px-4 py-1.5 rounded-full bg-surface-container-low text-secondary font-mono text-[10px] uppercase tracking-widest mb-6 border border-outline-variant/20">
              CONVOCATORIA 2026 · ACM UNSA
            </span>
            <h1 className="font-headline font-bold text-[3.5rem] lg:text-[6rem] leading-[1.1] tracking-tighter text-on-surface mb-8">
              Sé parte del{" "}
              <span className="kinetic-text italic">semillero</span> de
              ciberseguridad
            </h1>
            <p className="font-body text-xl text-on-surface-variant max-w-xl mb-12 leading-relaxed">
              No buscamos usuarios, buscamos arquitectos de la defensa digital.
              Únete al Comité de Ciberseguridad ACM UNSA, entrena en talleres
              prácticos y compite en CTFs durante toda la gestión 2026.
            </p>
            <div className="flex items-center space-x-6 text-on-surface-variant">
              <div className="flex -space-x-3">
                {[
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuD5qXH1g5e25tEBc4_yORyTAI8M9r0cLNJvWBq4I1jFVub0y1dR_gYBBtjLZ9k5qNWUPsr3qyVRfW2tlBCyCXv0Bc-x5KoX-CMb1dLz0OYCs_abUGiqVCmvwiPDWEyYYvJNm9AUDD45ivNYiUAyUwd8GoICwHKM6loM_UnLTVCDvmAXn-0LYXD6f-fq45fjqhfEmfTluIUNwWrgPgkagFR3K1hMx4PHDaaVdGDOIzl8ukc3eiknwMZrdg1uEfTI1WfyPFsDGW8Z8DQ",
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuDBgqlRB_cvxVfKPFVeTC1s1ay3c_qs2CSSiUmYrEaL6R6tXlikWkTAN875T_Glq0nMBRxXMOOQaqAyb0B_HvdnBjPk2dPeJUsNm6iCe6Q2oitfBqFcjb9alO9gJp2hTFDCaASCFfeZH-J_v9OrkvyQqOc0iCnfxYnrb2nItCex2rv_A38PeEaupvtqbezmsx3ybXdTNLRkLLDjlfEt7cOWQ3Dv0WLFl9OcJV74ct4cXKPiEmexwiH2__3Otv8J3w58aBttAHJpiKM",
                  "https://lh3.googleusercontent.com/aida-public/AB6AXuBk8UJ6JypLFgyu2doXXgSHeSZ3O0ZrpFG49hGb9OzOj4BZ6p-soWPW8b6CmxikR6K9I7Em-vaYjMeP2RMXp0-6UXTzTHIFRGO_M_oremiNges-FXSCz_ZLk5JOKAiarz-nbsPGSB0b9OWAPZim731WYWEcg2rIltr5_2z8BtQkWLuA9VRZx3YB-gozhbJffH_6Zt_n3WgpVjANUEXXZO1oFrG8bY4CUqeRaGWNID3T0mj4AJYcIEO4Il7EA_yoYPQIIRgWqX4S2nY",
                ].map((src, i) => (
                  <img
                    key={i}
                    className="w-12 h-12 rounded-full border-2 border-surface object-cover"
                    src={src}
                    alt=""
                  />
                ))}
              </div>
              <span className="text-sm font-medium tracking-tight">
                12 EVENTOS · 5 TALLERES · 2 CTFs EN 2026
              </span>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-5 relative">
            <div className="bg-surface-container-lowest p-8 lg:p-10 rounded-xl shadow-[0px_20px_40px_rgba(11,30,63,0.06)] border-t-2 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-0.5 kinetic-gradient"></div>
              <form
                className="space-y-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert(`Solicitud enviada. Pilar elegido: ${selected}`);
                }}
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-outline uppercase tracking-widest pl-1 block">
                      NOMBRE_USUARIO
                    </label>
                    <input
                      className="w-full bg-[#F7F9FC] border-none rounded-lg p-4 text-sm focus:ring-2 focus:ring-primary transition-all text-on-surface"
                      placeholder="Ej. Juan Pérez"
                      type="text"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-outline uppercase tracking-widest pl-1 block">
                      CORREO_ELECTRÓNICO
                    </label>
                    <input
                      className="w-full bg-[#F7F9FC] border-none rounded-lg p-4 text-sm focus:ring-2 focus:ring-primary transition-all text-on-surface"
                      placeholder="jperez@unsa.edu.pe"
                      type="email"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-[10px] text-outline uppercase tracking-widest pl-1 block">
                    ESPECIALIZACIÓN_NIVEL
                  </label>
                  <select className="w-full bg-[#F7F9FC] border-none rounded-lg p-4 text-sm focus:ring-2 focus:ring-primary appearance-none text-on-surface">
                    <option>Estudiante UNSA — Pregrado</option>
                    <option>Estudiante de otra universidad</option>
                    <option>Miembro ACM Capítulo Estudiantil</option>
                    <option>Egresado / Profesional Externo</option>
                  </select>
                </div>
                <div className="space-y-4">
                  <label className="font-mono text-[10px] text-outline uppercase tracking-widest pl-1 block">
                    PILARES_INTERÉS
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {pilares.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setSelected(p)}
                        className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                          selected === p
                            ? "kinetic-gradient text-white shadow-lg"
                            : "bg-surface-container-high text-on-surface-variant hover:bg-primary-container"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-[10px] text-outline uppercase tracking-widest pl-1 block">
                    MENSAJE_CIFRADO (OPCIONAL)
                  </label>
                  <textarea
                    className="w-full bg-[#F7F9FC] border-none rounded-lg p-4 text-sm focus:ring-2 focus:ring-primary transition-all text-on-surface"
                    placeholder="Cuéntanos por qué quieres ser un centinela..."
                    rows={3}
                  ></textarea>
                </div>
                <button
                  className="w-full kinetic-gradient text-white py-5 rounded-lg font-headline font-bold text-lg uppercase tracking-wider flex items-center justify-center gap-3 hover:shadow-xl hover:opacity-90 transition-all active:scale-[0.98]"
                  type="submit"
                >
                  Únete al SIG
                  <span className="material-symbols-outlined text-xl">
                    arrow_right_alt
                  </span>
                </button>
                <p className="text-center font-mono text-[9px] text-outline-variant">
                  PROTOCOLO DE ENTRADA SUJETO A REVISIÓN POR EL COMITÉ TÉCNICO
                </p>
              </form>
            </div>
            <div className="absolute -z-10 -bottom-8 -right-8 w-64 h-64 kinetic-gradient blur-3xl opacity-10 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Bento */}
      <section className="bg-surface-container-low py-24 px-8">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-auto md:h-[600px]">
            <div className="md:col-span-2 md:row-span-2 bg-surface-container-lowest p-10 rounded-xl flex flex-col justify-between group overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8">
                <span className="material-symbols-outlined text-6xl text-primary/10 group-hover:scale-110 transition-transform duration-500">
                  terminal
                </span>
              </div>
              <div>
                <span className="font-mono text-[10px] text-secondary tracking-[0.2em] mb-4 block">
                  BENEFICIO_01
                </span>
                <h3 className="font-headline font-bold text-4xl mb-6 leading-tight">
                  Laboratorios
                  <br />
                  Propios de Pruebas
                </h3>
                <p className="text-on-surface-variant max-w-xs">
                  Acceso exclusivo a entornos controlados para despliegue de
                  exploits y simulaciones de ataque en tiempo real.
                </p>
              </div>
              <div className="h-1.5 w-24 kinetic-gradient rounded-full"></div>
            </div>
            <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-xl flex items-center gap-8 group">
              <div className="w-20 h-20 rounded-xl bg-surface-container-high flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-primary text-3xl">
                  hub
                </span>
              </div>
              <div>
                <h4 className="font-headline font-bold text-2xl mb-2">
                  Comunidad ACM
                </h4>
                <p className="text-sm text-on-surface-variant">
                  Conexión directa con miembros del capítulo, mentores
                  externos y otros equipos invitados a los scrims de CTF.
                </p>
              </div>
            </div>
            <div className="md:col-span-1 bg-surface-container-lowest p-8 rounded-xl flex flex-col justify-center text-center group">
              <div className="font-headline font-bold text-5xl mb-2 kinetic-text">
                12
              </div>
              <span className="font-mono text-[9px] text-outline uppercase tracking-widest">
                Eventos en Gestión 2026
              </span>
            </div>
            <div className="md:col-span-1 bg-inverse-surface p-8 rounded-xl flex flex-col justify-center group relative overflow-hidden">
              <img
                className="absolute inset-0 w-full h-full object-cover opacity-20"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTGwZmx9afGWcXUYsNtw0BkcqlIgSjs42vE6B5fJXViOnTa-K6k3tbaSb7amr-fhaAZhqC0JF_fBo9BqGO0NoupN_mMv1a9P34CIrlmT0kobdGsMT74TZJzZXVHo7REHD1wVm9DqQkCfj5dLzq3fjmeWDfnr3vHufDNDDkPLlDX3JehcqxtrmN91BOPxcIki9xdLx2vD0H2mVn7eGCY89WF1zMShg370Son5Cf0-MdWAdVzUUuS-cmGyvKK2fq6eJd_BYcPhor7eg"
                alt=""
              />
              <div className="relative z-10">
                <h4 className="font-headline font-bold text-white text-xl mb-1">
                  Writeups & Ranking
                </h4>
                <p className="text-[10px] text-slate-400 font-mono">
                  CTF_INTERNO_22-10-2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
