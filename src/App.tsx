import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Eventos from "./pages/Eventos";
import EventoDetalle from "./pages/EventoDetalle";
import Equipo from "./pages/Equipo";
import Nosotros from "./pages/Nosotros";
import Unete from "./pages/Unete";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/eventos" element={<Eventos />} />
        <Route path="/eventos/:id" element={<EventoDetalle />} />
        <Route path="/equipo" element={<Equipo />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/unete" element={<Unete />} />
      </Routes>
      <Footer />
    </>
  );
}
