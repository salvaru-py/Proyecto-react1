import { useEffect, useState } from "react";
import ServicioCard from "./ServicioCard";
import CompListaCategorias from "./CompListaCategorias";
import { ObtenerServicios } from "../services/servicio.service";
import type { IServicio } from "../interfaces/servicio.interface";

interface IProps {
  reservarServicio: (servicio: IServicio) => void;
}

export default function CompListaServicios({
  reservarServicio,
}: IProps) {
  const [servicios, setServicios] = useState<IServicio[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    ObtenerServicios()
      .then((data) => setServicios(data))
      .catch(() => setError("No se pudieron cargar los servicios."));
  }, []);

  return (
    <div className="row">
      <CompListaCategorias />

      <div className="col-md-9">
        <h5 className="text-secondary mb-3">Nuestros Servicios</h5>

        {error && <p className="text-danger">{error}</p>}

        <div className="d-flex flex-wrap">
          {servicios.map((servicio) => (
            <div className="col-md-4 mb-4" key={servicio.id}>
              <ServicioCard
                servicio={servicio}
                reservar={reservarServicio}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}