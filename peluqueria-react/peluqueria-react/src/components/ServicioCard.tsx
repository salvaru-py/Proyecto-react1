import { Link } from "react-router-dom";
import type { IServicio } from "../interfaces/servicio.interface";

interface IProps {
  servicio: IServicio;
  reservar: (servicio: IServicio) => void;
}

export default function ServicioCard({ servicio, reservar }: IProps) {
  return (
    <div className="card h-100">
      <img
        src={`/image/${servicio.imagen}`} 
        alt={servicio.nombre}
        className="card-img-top"
      />
      <div className="card-body">
        <h5>{servicio.nombre}</h5>
        <p>{servicio.descripcion}</p>
        <h4>S/ {servicio.precio}</h4>
        <div className="d-flex justify-content-between">
          <button className="btn btn-primary" onClick={() => reservar(servicio)}>
            Reservar
          </button>
          <Link to={`/servicio/${servicio.id}`} className="btn btn-outline-secondary">
            Ver detalle
          </Link>
        </div>
      </div>
    </div>
  );
}
