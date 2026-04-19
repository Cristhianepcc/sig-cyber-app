export default function Footer() {
  return (
    <footer className="bg-white w-full border-t border-slate-100 relative pb-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 py-20 max-w-[1440px] mx-auto">
        <div className="space-y-6">
          <div className="text-xl font-bold tracking-tight text-slate-900 font-headline">
            SIG_CYBER
          </div>
          <p className="text-slate-500 font-body text-sm leading-relaxed">
            Comité de Ciberseguridad · ACM UNSA · Gestión 2026. Formando un
            semillero práctico, competitivo y disciplinado de hackers éticos
            en el sur del Perú.
          </p>
          <div className="font-mono text-xs text-indigo-500 font-medium">
            SYSTEM STATUS: OPERATIONAL
          </div>
        </div>
        <div>
          <h4 className="font-headline font-semibold text-slate-900 mb-6 uppercase tracking-wider text-xs">
            Explore
          </h4>
          <ul className="space-y-4 font-body text-sm">
            <li>
              <a className="text-slate-500 hover:text-indigo-400 transition-colors" href="#">
                Eventos
              </a>
            </li>
            <li>
              <a className="text-slate-500 hover:text-indigo-400 transition-colors" href="#">
                Bootcamp
              </a>
            </li>
            <li>
              <a className="text-slate-500 hover:text-indigo-400 transition-colors" href="#">
                Writeups
              </a>
            </li>
            <li>
              <a className="text-slate-500 hover:text-indigo-400 transition-colors" href="#">
                Hall of Fame
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline font-semibold text-slate-900 mb-6 uppercase tracking-wider text-xs">
            Legal
          </h4>
          <ul className="space-y-4 font-body text-sm">
            <li>
              <a className="text-slate-500 hover:text-indigo-400 transition-colors" href="#">
                Privacy
              </a>
            </li>
            <li>
              <a className="text-slate-500 hover:text-indigo-400 transition-colors" href="#">
                Terms
              </a>
            </li>
            <li>
              <a className="text-slate-500 hover:text-indigo-400 transition-colors" href="#">
                Contact
              </a>
            </li>
            <li>
              <a className="text-slate-500 hover:text-indigo-400 transition-colors" href="#">
                Security
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline font-semibold text-slate-900 mb-6 uppercase tracking-wider text-xs">
            System
          </h4>
          <div className="font-mono text-[10px] text-slate-500 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span>CORE: OPERATIONAL</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span>NETWORK: PROTECTED</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              <span>LAST_UPDATE: 2026.04.18</span>
            </div>
          </div>
        </div>
      </div>
      <div className="px-12 py-6 max-w-[1440px] mx-auto border-t border-slate-100">
        <p className="text-[10px] font-mono text-slate-500 text-center md:text-left">
          © 2026 THE LUMINOUS SENTINEL. SYSTEM STATUS: OPERATIONAL · ACM UNSA
          CYBERSECURITY SIG
        </p>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#00D4FF] via-[#6366F1] to-[#EC4899]"></div>
    </footer>
  );
}
