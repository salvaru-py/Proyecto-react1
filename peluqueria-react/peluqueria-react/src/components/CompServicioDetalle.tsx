interface IServicio {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  categoria: string;
  duracion: string;
}

interface IProps {
  servicio: IServicio;
  reservar: (servicio: IServicio) => void;
}

export default function CompServicioDetalle({ servicio, reservar }: IProps) {
  return (
    <div className="col-md-9">
      <h5 className="text-secondary">Detalle del Servicio</h5>

      <div className="card">
        <div className="row g-0">
          <div className="col-md-4">
            <img
              src={`/image/${servicio.imagen}`} 
              alt={servicio.nombre}
              className="img-fluid rounded-start"
            />
          </div>

          <div className="col-md-8">
            <div className="card-body">
              <h4 className="text-primary">{servicio.nombre}</h4>
              <p>{servicio.descripcion}</p>
              <p className="text-muted">Duración: {servicio.duracion}</p>
              <h3 className="text-primary">S/ {servicio.precio}</h3>
              <div className="text-end">
                <button
                  className="btn btn-warning"
                  onClick={() => reservar(servicio)}
                >
                  Reservar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
