import CompCabecera from "./CompCabecera";
import CompListaServicios from "./CompListaServicios";
import CompPiePagina from "./CompPiePagina";

interface IProps {
  reservarServicio: (servicio: any) => void;
  cantidad: number;
}

export default function PageListaServicios({ reservarServicio, cantidad }: IProps) {
  return (
    <>
      <CompCabecera cantidad={cantidad} />

      <main className="container">
        <CompListaServicios reservarServicio={reservarServicio} />
      </main>

      <CompPiePagina />
    </>
  );
}
