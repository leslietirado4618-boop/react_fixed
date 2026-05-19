import { Link } from "react-router-dom";

export default function EspanolPreparatoria() {
  return (
    <>
      <h1>Listado de temas.</h1>
      <ul>
        <li><Link to="/texto_expositivo">Texto expositivo.</Link></li>
      </ul>
    </>
  );
}
