const partners = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD6STmoIF0OGe3l8jPK4-_Wtn4Wk_uTvlQT89GARnZ24i4DKi2tUcq2D9mcPVxJuVPxBq8hHpDvhgoI-ZLNu98LIUhtA-Y1GjjkHq45zoTNzh3qGFON-EQGEXivIKPmE0Z5TZD91Vq5wGKt8YHNlcMHT13n0WEK8NydUlLbXdnSABVQhEwH1YVVCB4fgeza2VO3cTCOoeiPgr9QPyyegQZsUgduL0iGJeAacLl80MMhFL92Ee82fzIqXQ9rzUyFADBQaDfbk-VNJnY",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBP5VfwGhJZJa98dDwrMSgyWx-YV0gLTsmMULg5-0wuU04lHsV5W2UzhCH2YojX6_HDQliF_xnn-RlcCooySypIn5povlx9gKKD1w82G8ioTeUnjseO0XCt2iwHCSfEOcHfkq3GttnCOCUgkGe1wCLLPWJYLH7qW8vSq-TsdXkUbhYI6Oq6l_dSuorHfYMkYwfHRVWP9RAp6msoBYu1yNiniBMOdXE3LwbwpRvu3YuRZk6PM0EiVKFade74d-xXInIvoHxC_qNBpXk",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAm53fodCje807WerHxlSV9nnZzwLPVz1qOBDV_jLr57ikZFgg7WLZcU5eipzNd-2yYvBGRMbd5FYRB2kEXxnJDsK02Xlk_IB6omjlFKwj0UHAv9Ybh8vKzF6MRHeaTMYRdazMxMJYF9Kqlz493ejfUoCzw0r2lzmHqgZSCB6sJMxnWSjedZxJyj9s8FvHWGg5PgAhTIJqkrQg6yaPZBNt2Y5t24tLzLobuSYpTnI5yjK6F90KI4Yr1xi9XrO9HILXOA9n-pyW3gDc",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCWNVvibwvD_WETBMYB8_SvnzARPpM6spfR3ptRetK6cLDNHBmaQcjUPaVVRPn4uBivtg9ZcSbgc7-w2VZY0Kc_p046QgHDZgJ7vLwmsSmd3tjVji9rSgPORiEr0RwvdKTHUK2BUcJN4VgrJ1pYSrs9FflEuVNfHXt8nuDQ1MxOpWH3OjMdxjxenola7lycF4hpLrBXQbDZAx-CLMbWgzKwsur8auprKxh77CA0Qm2161wt3mvHn0ORWFqH2GeDRr0ApSJ8BiVrxgA",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCOUi6dvdP3OIxtB8JOLh8XwUR4bPyfrDlibD2n0e7BmQ7-vuEr9B7M0CxtOhmQ5V1eW4xO1sOps2yxnnCSTBbequFNqIgSx5q8mwWYBgFjs4ShoPHkhFEqJln63EYfN7t9lb9zJQIUZ7-96Z6L2CZFweyom5jjPSW9vBG4mowBUIhnO9E0GcUsOlR8aMzS5jHUZCPzhayTq7KHF1AdJLXDWoB1aG6d-IzutnAllModHuceLIM_1bVvmMRcYUJ8qp9VqGuJNN7sWSY",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD9sqO8C7Rs3q_QBTEPmZzC3FTc3dhPgxFqk_UcsbBEAfviRZ_VSureLtcw0_2R7qZXW3WFOr5YuemYlmXsjwRCxb97GTOK8S0n3A8jsV-7m1ZEwCXM8vA_jyhF73yVs8PW3XfT1GKthE2xss-1DgqZPMBpiY2lCyg9u3sg8jdEvdw6hnz3oAKUzQv-Y8F8I6zbAroWOjOd2AtripXB_ZWQegTUmuAhbPXzR892ejCFD69LD7YcggppGlf6Xu1eFEVNBB7vx3hbd0I",
];

export default function Nosotros() {
  return (
    <>
      {/* Hero */}
      <header className="relative overflow-hidden bg-surface-container-lowest pt-20 pb-32">
        <div className="max-w-[1440px] mx-auto px-8 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <p className="font-mono text-secondary mb-6 tracking-widest uppercase text-xs">
              COMITÉ DE CIBERSEGURIDAD · ACM UNSA · GESTIÓN 2026
            </p>
            <h1 className="font-headline text-7xl md:text-9xl font-bold tracking-tighter leading-[0.9] text-on-surface mb-12">
              Un semillero de{" "}
              <span className="kinetic-gradient-text">hackers éticos.</span>
            </h1>
          </div>
          <div className="lg:col-span-4 flex flex-col justify-end">
            <p className="text-xl text-on-surface-variant leading-relaxed font-light italic border-l-4 border-primary pl-6 mb-8">
              "Aprendizaje práctico, competitivo y disciplinado. Dejamos de
              lado lo meramente teórico para enfrentar problemas reales."
            </p>
            <div className="flex items-center gap-4">
              <span className="w-12 h-[1px] bg-outline-variant"></span>
              <span className="font-mono text-sm uppercase text-secondary">
                Arequipa, Perú
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Story */}
      <section className="bg-surface-container-low py-24">
        <div className="max-w-[1440px] mx-auto px-8 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
            <div className="relative group">
              <div className="absolute -inset-4 bg-primary/5 rounded-2xl transition-all group-hover:bg-primary/10"></div>
              <img
                alt="Cybersecurity center"
                className="relative rounded-xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 w-full object-cover aspect-[4/5]"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfOYHcTOA37ysjudscIq69LsClaN78FnWHAG0RxCCdo_4cqa_9whpKLfpgWXHoEAjFmYU3AhAAy_NZmGCOoFCaVfPeYhQ4R6KZfuw2YE0Qtm97sx4tNuGVIE6I6giUvHVAC4d_q-JIw52_wHesyDogXJ-DMccN5gzJdTTSERR7QtnpEFWEGESKcGE2WpDa22p2u0NmY_NsVe6S8vxqonc5zxGly_bKT6NMaEMGl016yy6xOaK3nDXGWN91-woxnwpewGS97AF3beI"
              />
            </div>
            <div className="flex flex-col justify-center h-full">
              <h2 className="font-headline text-5xl font-bold mb-8 text-on-surface leading-tight">
                Nuestra Razón de{" "}
                <span className="text-primary">Ser</span>.
              </h2>
              <div className="space-y-6 text-lg text-on-surface-variant leading-relaxed">
                <p>
                  El Comité de Ciberseguridad de la ACM tiene como propósito
                  formar una base sólida de especialistas en ciberseguridad
                  con habilidades técnicas reales. Nos enfocamos en el
                  aprendizaje práctico, competitivo y disciplinado, dejando
                  de lado actividades meramente teóricas o introductorias.
                </p>
                <p>
                  Nuestra relevancia radica en preparar a los miembros para
                  resolver problemas reales de seguridad, competir en CTFs y
                  desarrollar pensamiento ofensivo y analítico desde el primer
                  taller hasta el cierre de la gestión.
                </p>
              </div>
              <div className="mt-12 grid grid-cols-2 gap-8">
                <div>
                  <span className="font-mono text-4xl font-bold text-primary block mb-2">
                    2026
                  </span>
                  <span className="uppercase text-secondary tracking-widest text-xs">
                    Gestión Actual
                  </span>
                </div>
                <div>
                  <span className="font-mono text-4xl font-bold text-primary block mb-2">
                    12
                  </span>
                  <span className="uppercase text-secondary tracking-widest text-xs">
                    Eventos Planificados
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-32 bg-surface-container-lowest">
        <div className="max-w-[1440px] mx-auto px-8 md:px-12 text-center mb-20">
          <h2 className="font-headline text-5xl font-bold mb-4">
            Nuestro Propósito
          </h2>
          <div className="w-24 h-1 kinetic-gradient mx-auto"></div>
        </div>
        <div className="max-w-[1440px] mx-auto px-8 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-12 rounded-2xl bg-white shadow-[0px_20px_40px_rgba(11,30,63,0.06)] border border-outline-variant/10 group hover:-translate-y-2 transition-transform duration-500">
            <div className="w-16 h-16 rounded-full bg-primary-container/20 flex items-center justify-center mb-8">
              <span
                className="material-symbols-outlined text-primary text-4xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                security
              </span>
            </div>
            <h3 className="font-headline text-3xl font-bold mb-6">Misión</h3>
            <p className="text-xl text-on-surface-variant leading-relaxed">
              Formar durante la gestión 2026 un equipo técnico y competitivo
              en ciberseguridad, capaz de resolver retos reales, participar
              activamente en CTFs y consolidarse como semillero de futuros
              pentesters e investigadores.
            </p>
          </div>
          <div className="p-12 rounded-2xl bg-white shadow-[0px_20px_40px_rgba(11,30,63,0.06)] border border-outline-variant/10 group hover:-translate-y-2 transition-transform duration-500">
            <div className="w-16 h-16 rounded-full bg-tertiary-container/20 flex items-center justify-center mb-8">
              <span
                className="material-symbols-outlined text-tertiary text-4xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                visibility
              </span>
            </div>
            <h3 className="font-headline text-3xl font-bold mb-6">Visión</h3>
            <p className="text-xl text-on-surface-variant leading-relaxed">
              Ser el referente del sur del Perú en formación práctica de
              ciberseguridad universitaria, mediante talleres intensivos,
              entrenamientos disciplinados y competencias internas que
              proyecten talento real al ecosistema profesional.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 kinetic-gradient text-on-primary overflow-hidden relative">
        <div className="max-w-[1440px] mx-auto px-8 md:px-12 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {[
              ["12", "Eventos en 2026"],
              ["05", "Talleres Técnicos"],
              ["02", "Competencias CTF"],
              ["100%", "Modalidad Presencial"],
            ].map(([n, l]) => (
              <div key={l}>
                <span className="font-mono text-6xl md:text-8xl font-bold block mb-2 tracking-tighter">
                  {n}
                </span>
                <span className="font-headline font-semibold uppercase tracking-widest text-sm opacity-80">
                  {l}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-32 bg-surface">
        <div className="max-w-[1440px] mx-auto px-8 md:px-12">
          <h3 className="font-mono text-secondary mb-16 text-center tracking-[0.3em] uppercase text-sm">
            Aliados Estratégicos
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 items-center justify-items-center">
            {partners.map((src, i) => (
              <img
                key={i}
                className="h-8 grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all cursor-pointer"
                src={src}
                alt={`partner-${i}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-40 bg-surface-container-highest flex items-center justify-center">
        <div className="max-w-4xl px-8 text-center">
          <span
            className="material-symbols-outlined text-primary text-6xl mb-8 block"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            format_quote
          </span>
          <blockquote className="font-headline text-4xl md:text-6xl font-bold text-on-surface leading-tight mb-12">
            "No formamos usuarios. Formamos{" "}
            <span className="italic text-primary">arquitectos</span> de la
            defensa digital."
          </blockquote>
          <cite className="font-mono text-secondary uppercase tracking-widest not-italic">
            — DIRECTIVA 2026 · COMITÉ DE CIBERSEGURIDAD ACM UNSA
          </cite>
        </div>
      </section>
    </>
  );
}
