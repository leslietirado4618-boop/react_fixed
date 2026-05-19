import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  // Estado para menú móvil
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <nav className="navbar-container">
      {/* Botón hamburguesa visible solo en móviles */}
      <button
        className="menu-toggle"
        onClick={() => setMenuAbierto(!menuAbierto)}
        aria-label="Abrir menú de navegación"
      >
        ☰
      </button>

      <ul className={`menu ${menuAbierto ? "menu-abierto" : ""}`}>
        <li><Link to="/inicio" onClick={cerrarMenu}>Inicio</Link></li>

        <li>
          <Link to="/primaria" onClick={cerrarMenu}>Primaria</Link>
          <ul className="submenu">
            <li><Link to="/matematicas_primaria" onClick={cerrarMenu}>Matemáticas</Link></li>
            <li><Link to="/espanol_primaria" onClick={cerrarMenu}>Español</Link></li>
            <li><Link to="/ciencias_naturales" onClick={cerrarMenu}>Ciencias Naturales</Link></li>
          </ul>
        </li>

        <li>
          <Link to="/secundaria" onClick={cerrarMenu}>Secundaria</Link>
          <ul className="submenu">
            <li><Link to="/matematicas_secundaria" onClick={cerrarMenu}>Matemáticas</Link></li>
            <li><Link to="/espanol_secundaria" onClick={cerrarMenu}>Español</Link></li>
            <li><Link to="/historia_secundaria" onClick={cerrarMenu}>Historia</Link></li>
          </ul>
        </li>

        <li>
          <Link to="/preparatoria" onClick={cerrarMenu}>Preparatoria</Link>
          <ul className="submenu">
            <li><Link to="/ingles_preparatoria" onClick={cerrarMenu}>Inglés</Link></li>
            <li><Link to="/espanol_preparatoria" onClick={cerrarMenu}>Español</Link></li>
            <li><Link to="/fisica_preparatoria" onClick={cerrarMenu}>Física</Link></li>
          </ul>
        </li>

        <li>
          <Link to="/grado_superior" onClick={cerrarMenu}>Grado Superior</Link>
          <ul className="submenu">
            <li><Link to="/ingles_nivel_superior" onClick={cerrarMenu}>Inglés</Link></li>
            <li><Link to="/fisica_grado_superior" onClick={cerrarMenu}>Física</Link></li>
            <li><Link to="/quimica_grado_superior" onClick={cerrarMenu}>Química</Link></li>
          </ul>
        </li>
      </ul>
    </nav>
  );
}
