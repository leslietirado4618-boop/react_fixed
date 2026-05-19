import { useState } from "react";

const RESPUESTAS_CORRECTAS = { 1: 1, 2: 2 };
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
      texto: "1. ¿Cuál es la principal intención de un texto expositivo?",
      opciones: [
        "Convencer al lector mediante argumentos",
        "Transmitir información de manera objetiva",
        "Expresar las emociones y opiniones del autor",
      ],
    },
    {
      id: 2,
      texto: "2. ¿Cómo se llama la parte del texto expositivo donde se resumen los aspectos fundamentales del tema?",
      opciones: ["Introducción", "Desarrollo", "Conclusión"],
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

export default function TextoExpositivo() {
  return (
    <div className="color-fondo">
      <h1>Texto expositivo</h1>
      <p>Te explicamos qué es un texto expositivo, sus características, tipos y estructura. Además, ejemplos y cómo hacer uno.</p>

      <h2>¿Qué es un texto expositivo?</h2>
      <p>El texto expositivo es aquel texto que ofrece al lector una información explícita sobre un tema puntual, de manera objetiva, es decir, sin que medie en ningún momento la opinión del autor o sus posicionamientos.</p>
      <p>La intención única de los textos expositivos es la de agotar el tema, es decir, transmitir al lector una información. Comúnmente, los textos expositivos se circunscriben al asunto que abordan, sin ir más allá y sin echar mano a contenidos emotivos.</p>
      <p>✅ Transmiten información, pues tienen como único fin el de comunicar al lector un conocimiento específico.</p>
      <p>✅ Aspiran a la objetividad, es decir, no proponen un punto de vista ni lo defienden mediante argumentos de ningún tipo.</p>
      <p>✅ Pueden emplear figuras retóricas y otros mecanismos para presentar de manera más eficiente su contenido.</p>
      <p>✅ Suelen utilizar un registro formal, con oraciones en presente intemporal y modo indicativo.</p>
      <p>✅ Pueden incluir explicaciones, ejemplos, resúmenes y otras estrategias para jerarquizar la información.</p>

      <h2>Tipos de texto expositivo</h2>
      <p>Los textos expositivos se clasifican en dos grupos dependiendo del lector al cual están dirigidos:</p>
      <p>✅ <strong>Textos expositivos divulgativos:</strong> Están dirigidos a un público amplio, sin requerimientos previos especializados, y abordan temas de interés general con lenguaje llano y accesible.</p>
      <p>✅ <strong>Textos expositivos especializados:</strong> Están destinados a un público reducido y especializado, ya que manejan un lenguaje técnico, complejo o exigente para el lector.</p>

      <h2>Estructura de los textos expositivos</h2>
      <p>✅ <strong>Introducción:</strong> Es donde se le brinda al lector el contexto necesario para conocer el tema en cuestión.</p>
      <p>✅ <strong>Desarrollo:</strong> Constituye el cuerpo del texto, en donde se lleva a cabo la exposición de la información de manera clara y organizada.</p>
      <p>✅ <strong>Conclusión:</strong> Es donde se resumen los aspectos fundamentales del tema y se recapitula lo expuesto anteriormente.</p>

      <Quiz />
    </div>
  );
}
