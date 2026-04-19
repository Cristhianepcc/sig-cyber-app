import { NavLink, Link } from "react-router-dom";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/eventos", label: "Eventos" },
  { to: "/equipo", label: "Equipo" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/unete", label: "Únete" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 w-full z-50 border-b border-slate-100/20 bg-white/70 backdrop-blur-xl shadow-[0px_20px_40px_rgba(11,30,63,0.06)]">
      <nav className="flex justify-between items-center px-8 py-4 max-w-[1440px] mx-auto">
        <Link
          to="/"
          className="text-2xl font-black tracking-tighter text-slate-950 font-headline"
        >
          SIG_CYBER
        </Link>
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `font-headline font-bold tracking-tight uppercase text-sm transition-all ${
                  isActive
                    ? "text-indigo-600 border-b-2 border-indigo-500 pb-1"
                    : "text-slate-700 hover:text-indigo-500"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>
        <Link
          to="/unete"
          className="kinetic-gradient text-white px-6 py-2.5 rounded-lg font-headline font-bold tracking-tight uppercase text-sm hover:opacity-80 transition-all scale-95 active:scale-90"
        >
          Join Now
        </Link>
      </nav>
    </header>
  );
}
