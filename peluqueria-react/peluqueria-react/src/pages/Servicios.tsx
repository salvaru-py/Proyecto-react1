import CompListaServicios from "../components/CompListaServicios";

interface IProps {
  reservarServicio: (servicio: any) => void;
}

export default function Servicios({ reservarServicio }: IProps) {
  return (
    <div className="container my-4">
      <h1 className="text-primary mb-3">Nuestros Servicios</h1>
      <CompListaServicios reservarServicio={reservarServicio} />
    </div>
  );
}
