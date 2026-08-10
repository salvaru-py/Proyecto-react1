import { NavLink } from "react-router-dom";

interface IProps {
  cantidad: number; // reservas
}

export default function CompCabecera({ cantidad }: IProps) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-3">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          Peluquería React
        </NavLink>

        <div className="collapse navbar-collapse" id="menuPrincipal">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/servicios">Servicios</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/nosotros">Nosotros</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/contacto">Contacto</NavLink>
            </li>
          </ul>
          <span className="text-warning">
            💇 {cantidad} reserva(s)
          </span>
        </div>
      </div>
    </nav>
  );
}
