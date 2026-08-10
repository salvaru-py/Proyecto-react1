import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CompListaCategorias from "./CompListaCategorias";
import CompServicioDetalle from "./CompServicioDetalle";
import type { IServicio } from "../interfaces/servicio.interface";
import { obtenerServicioPorId } from "../services/servicio.service";

interface IProps {
  reservarServicio: (servicio: any) => void;
  cantidad: number;
}

export default function PageServicio({ reservarServicio }: IProps) {
  const { id } = useParams();
  const [servicio, setServicio] = useState<IServicio | null>(null);
  const [cargando, setCargando] = useState<boolean>(true);

  useEffect(() => {
    if (id) {
      obtenerServicioPorId(Number(id))
        .then((data) => {
          setServicio(data);
          setCargando(false);
        })
        .catch((error) => {
          console.error(error);
          setCargando(false);
        });
    }
  }, [id]);

  if (cargando) {
    return (
      <main className="container text-center my-5">
        <p>Cargando servicio...</p>
      </main>
    );
  }

  return (
    <main className="container my-4">
      <div className="row">
        <CompListaCategorias />
        {servicio ? (
          <CompServicioDetalle servicio={servicio} reservar={reservarServicio} />
        ) : (
          <h2 className="text-danger">Servicio no encontrado</h2>
        )}
      </div>
    </main>
  );
}