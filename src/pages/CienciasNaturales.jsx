import { Link } from "react-router-dom";

export default function CienciasNaturales() {
  return (
    <>
      <h1>Listado de temas.</h1>
      <ul>
        <li><Link to="/ciclo_agua">Ciclo del agua.</Link></li>
      </ul>
    </>
  );
}
