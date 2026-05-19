import { useState } from "react";

const RESPUESTAS_CORRECTAS = { 1: 2, 2: 1 };
const LETRAS = ["A", "B", "C"];

function Quiz() {
  const [seleccion, setSeleccion] = useState({ 1: null, 2: null });
  const [enviado, setEnviado] = useState({ 1: false, 2: false });
  const [puntaje, setPuntaje] = useState(0);

  function seleccionar(numPregunta, indice) {
    if (enviado[numPregunta]) return;
    setSeleccion(prev => ({ ...prev, [numPregunta]: indice }));
  }

  function enviar(numPregunta) {
    if (seleccion[numPregunta] === null) return;
    const esCorrecta = seleccion[numPregunta] === RESPUESTAS_CORRECTAS[numPregunta];
    if (esCorrecta) setPuntaje(p => p + 1);
    setEnviado(prev => ({ ...prev, [numPregunta]: true }));
  }

  function reiniciar() {
    setSeleccion({ 1: null, 2: null });
    setEnviado({ 1: false, 2: false });
    setPuntaje(0);
  }

  function getClaseOpcion(numPregunta, indice) {
    if (!enviado[numPregunta]) {
      return seleccion[numPregunta] === indice ? "opcion seleccionada" : "opcion";
    }
    if (indice === RESPUESTAS_CORRECTAS[numPregunta]) return "opcion correcta bloqueada";
    if (seleccion[numPregunta] === indice) return "opcion incorrecta bloqueada";
    return "opcion bloqueada";
  }

  function getBurbuja(numPregunta, indice) {
    if (!enviado[numPregunta]) {
      return seleccion[numPregunta] === indice ? "●" : LETRAS[indice];
    }
    if (indice === RESPUESTAS_CORRECTAS[numPregunta]) return "✓";
    if (seleccion[numPregunta] === indice) return "✗";
    return LETRAS[indice];
  }

  const preguntas = [
    {
      id: 1,
      texto: "1. ¿En qué período de la prehistoria surgió la agricultura y la vida sedentaria?",
      opciones: ["Paleolítico", "Mesolítico", "Neolítico"],
    },
    {
      id: 2,
      texto: "2. ¿Hasta qué año aproximadamente se extiende la prehistoria, con la invención de la escritura?",
      opciones: ["5,000 a.C.", "3,300 a.C.", "10,000 a.C."],
    },
  ];

  return (
    <div className="quiz-seccion">
      <h2>¡Pon a prueba lo que aprendiste!</h2>
      <p className="quiz-intro">Selecciona una opción y presiona <strong>Enviar respuesta</strong>. Si te equivocas, usa <strong>Reiniciar quiz</strong> para intentarlo de nuevo.</p>

      <div className="marcador">
        <div>
          <div className="marcador-texto">Puntaje</div>
          <div className="marcador-numero">{puntaje} / 2</div>
        </div>
        <button className="btn-reiniciar" onClick={reiniciar}>🔄 Reiniciar quiz</button>
      </div>

      {preguntas.map(pregunta => (
        <div className="pregunta-bloque" key={pregunta.id}>
          <p className="pregunta-titulo">{pregunta.texto}</p>
          {pregunta.opciones.map((opcion, i) => (
            <div
              key={i}
              className={getClaseOpcion(pregunta.id, i)}
              onClick={() => seleccionar(pregunta.id, i)}
            >
              <span className="burbuja">{getBurbuja(pregunta.id, i)}</span>
              {opcion}
            </div>
          ))}
          {seleccion[pregunta.id] !== null && !enviado[pregunta.id] && (
            <button className="btn-enviar" style={{display:"inline-block"}} onClick={() => enviar(pregunta.id)}>
              ✔ Enviar respuesta
            </button>
          )}
          {enviado[pregunta.id] && (
            <div className={`retroalimentacion ${seleccion[pregunta.id] === RESPUESTAS_CORRECTAS[pregunta.id] ? "bien" : "mal"}`}>
              {seleccion[pregunta.id] === RESPUESTAS_CORRECTAS[pregunta.id]
                ? "¡Correcto! Muy bien."
                : "Incorrecto. La respuesta correcta está marcada en verde."}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Prehistoria() {
  return (
    <div className="color-fondo">
      <h1>Prehistoria: Qué es, períodos, etapas y la historia misma.</h1>

      <figure className="centrar-imagen">
        <img src="/img/prehistoria.jpg" alt="Imagen de la Prehistoria" style={{width: "400px"}} />
      </figure>

      <p>La prehistoria es un impresionante período que abarca los primeros pasos de la humanidad, desde la aparición de los homínidos hasta el desarrollo de las primeras civilizaciones con la invención de la escritura.</p>

      <h3>¿Qué es la prehistoria?</h3>
      <p>La prehistoria es definida como el período de tiempo que precede la existencia de registros escritos. Este intervalo se extiende desde la aparición de los primeros homínidos, hace aproximadamente 2.5 millones de años, hasta la invención de la escritura, alrededor del año 3300 a.C.</p>

      <h3>Importancia de la prehistoria en la comprensión de la humanidad</h3>
      <p>La prehistoria es crucial para entender los orígenes y desarrollos de la humanidad. Estudiar este período nos permite comprender la evolución biológica y cultural de nuestros antepasados, así como su adaptación a diferentes entornos.</p>

      <h3>Períodos de la prehistoria: un vistazo general</h3>
      <p>La prehistoria se divide en varios períodos:</p>
      <p><strong>Edad de Piedra:</strong> Se divide en tres etapas: Paleolítico, Mesolítico y Neolítico.</p>
      <p><strong>Edad de los Metales:</strong> Incluye la Edad del Cobre, Edad del Bronce y Edad del Hierro.</p>

      <h2>La Edad de Piedra: características y subdivisiones</h2>

      <h3>Paleolítico: los primeros homínidos y su vida</h3>
      <p>El Paleolítico, que abarca desde aproximadamente 2.5 millones de años hasta 10,000 a.C., es la etapa inicial de la prehistoria. Los cazadores-recolectores desarrollaron herramientas de piedra y comenzó a aparecer el arte rupestre.</p>

      <h3>Mesolítico: transición y adaptación al entorno</h3>
      <p>El Mesolítico (aprox. 10,000 a.C. — 5,000 a.C.) es considerado un período de transición. A medida que el clima se volvía más cálido, los humanos se adaptaron a nuevos entornos y los asentamientos comenzaron a ser más permanentes.</p>

      <h3>Neolítico: el surgimiento de la agricultura y la vida sedentaria</h3>
      <p>El Neolítico (aprox. 10,000 a.C. — 4,500 a.C.) marcó una revolución: la invención de la agricultura. Esta nueva forma de producir alimentos permitió a las comunidades establecer asentamientos permanentes y propició el crecimiento de sociedades más complejas.</p>

      <h3>Conclusiones: la relevancia de la prehistoria para la historia humana</h3>
      <p>La prehistoria es un período significativo que sirve como el cimiento de la historia humana. Desde el uso de herramientas de piedra en el Paleolítico hasta la complejidad social y tecnológica de la Edad de los Metales, cada etapa revela la admirable capacidad de los humanos para adaptarse y evolucionar.</p>

      <Quiz />
    </div>
  );
}
