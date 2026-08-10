import { Route, Routes } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import Nosotros from "./pages/Nosotros";
import Contacto from "./pages/Contacto";
import Servicios from "./pages/Servicios";

import PageServicio from "./components/PageServicio";
import CompCabecera from "./components/CompCabecera";
import CompPiePagina from "./components/CompPiePagina";

function App() {
  const [reservas, setReservas] = useState(0);

  const reservarServicio = (servicio: any) => {
    setReservas((prev) => prev + 1);
    console.log("Servicio reservado:", servicio.nombre);
  };

  return (
    <>

      <CompCabecera cantidad={reservas} />

      <main className="container my-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/servicios"
            element={<Servicios reservarServicio={reservarServicio} />}
          />
          <Route
            path="/servicio/:id"
            element={
              <PageServicio
                reservarServicio={reservarServicio}
                cantidad={reservas}
              />
            }
          />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
        </Routes>
      </main>

      <CompPiePagina />
    </>
  );
}

export default App;
