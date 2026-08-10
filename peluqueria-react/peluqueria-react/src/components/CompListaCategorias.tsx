import categorias from "../data/categorias.json";

export default function CompListaCategorias() {
  return (
    <div className="col-md-3">
      <h5 className="text-secondary">Categorías</h5>
      <div className="list-group">
        {categorias.map((cat) => (
          <a key={cat.id} href="#" className="list-group-item list-group-item-action">
            {cat.nombre}
          </a>
        ))}
      </div>
    </div>
  );
}
