import { Link } from "react-router-dom";

export default function HistoriaSecundaria() {
  return (
    <>
      <h1>Listado de temas.</h1>
      <ul>
        <li><Link to="/prehistoria">Prehistoria.</Link></li>
      </ul>
    </>
  );
}
