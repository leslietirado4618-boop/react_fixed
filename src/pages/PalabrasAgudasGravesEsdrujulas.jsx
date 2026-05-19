import { useState } from "react";

const RESPUESTAS_CORRECTAS = { 1: 1, 2: 1, 3: 2 };
const LETRAS = ["A", "B", "C"];

function Quiz() {
  const [seleccion, setSeleccion] = useState({ 1: null, 2: null, 3: null });
  const [enviado, setEnviado] = useState({ 1: false, 2: false, 3: false });
  const [puntaje, setPuntaje] = useState(0);

  function seleccionar(numPregunta, indice) {
    if (enviado[numPregunta]) return;
    setSeleccion(prev => ({ ...prev, [numPregunta]: indice }));
  }

  function enviar(numPregunta) {
    if (seleccion[numPregunta] === null) return;
    if (seleccion[numPregunta] === RESPUESTAS_CORRECTAS[numPregunta])
      setPuntaje(p => p + 1);
    setEnviado(prev => ({ ...prev, [numPregunta]: true }));
  }

  function reiniciar() {
    setSeleccion({ 1: null, 2: null, 3: null });
    setEnviado({ 1: false, 2: false, 3: false });
    setPuntaje(0);
  }

  function getClase(numPregunta, indice) {
    if (!enviado[numPregunta])
      return seleccion[numPregunta] === indice ? "opcion seleccionada" : "opcion";
    if (indice === RESPUESTAS_CORRECTAS[numPregunta]) return "opcion correcta bloqueada";
    if (seleccion[numPregunta] === indice) return "opcion incorrecta bloqueada";
    return "opcion bloqueada";
  }

  function getBurbuja(numPregunta, indice) {
    if (!enviado[numPregunta])
      return seleccion[numPregunta] === indice ? "●" : LETRAS[indice];
    if (indice === RESPUESTAS_CORRECTAS[numPregunta]) return "✓";
    if (seleccion[numPregunta] === indice) return "✗";
    return LETRAS[indice];
  }

  const preguntas = [
    {
      id: 1,
      texto: '1. La palabra "canción" es:',
      opciones: ["Grave", "Aguda", "Esdrújula"],
    },
    {
      id: 2,
      texto: '2. La palabra "árbol" es:',
      opciones: ["Aguda", "Grave", "Esdrújula"],
    },
    {
      id: 3,
      texto: '3. La palabra "música" es:',
      opciones: ["Grave", "Aguda", "Esdrújula"],
    },
  ];

  return (
    <div className="quiz-seccion">
      <h2>¡Pon a prueba lo que aprendiste!</h2>
      <p className="quiz-intro">
        Selecciona una opción y presiona <strong>Enviar respuesta</strong>. Si te equivocas, usa <strong>Reiniciar quiz</strong> para intentarlo de nuevo.
      </p>
      <div className="marcador">
        <div>
          <div className="marcador-texto">Puntaje</div>
          <div className="marcador-numero">{puntaje} / 3</div>
        </div>
        <button className="btn-reiniciar" onClick={reiniciar}>🔄 Reiniciar quiz</button>
      </div>

      {preguntas.map(pregunta => (
        <div className="pregunta-bloque" key={pregunta.id}>
          <p className="pregunta-titulo">{pregunta.texto}</p>
          {pregunta.opciones.map((opcion, i) => (
            <div
              key={i}
              className={getClase(pregunta.id, i)}
              onClick={() => seleccionar(pregunta.id, i)}
            >
              <span className="burbuja">{getBurbuja(pregunta.id, i)}</span>
              {opcion}
            </div>
          ))}
          {seleccion[pregunta.id] !== null && !enviado[pregunta.id] && (
            <button
              className="btn-enviar"
              style={{ display: "inline-block" }}
              onClick={() => enviar(pregunta.id)}
            >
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

export default function PalabrasAgudasGravesEsdrujulas() {
  return (
    <>
      <h1>Palabras agudas, graves y esdrújulas.</h1>

      <section className="color-fondo">
        <p>En español, las palabras se clasifican en agudas, graves (o llanas), esdrújulas y sobreesdrújulas según el lugar que ocupe la sílaba tónica, que es aquella se pronuncia con más intensidad.</p>
        <p>Ejemplos de palabras agudas, graves y esdrújulas:</p>
        <ol>
          <li>Agudas: ratón, cartel, eligió, audaz, jugarás.</li>
          <li>Graves: diccionario, fútbol, marciano, mártir, raqueta.</li>
          <li>Esdrújulas: ángulo, péndulo, pétalo, muérdago, mímica.</li>
        </ol>
        <p>La sílaba sobre la que cae la acentuación recibe el nombre de sílaba tónica, mientras que el resto son sílabas átonas. De acuerdo con su acentuación, las palabras pueden ser:</p>
        <p><strong>Palabras agudas.</strong> Son aquellas cuya última sílaba es tónica. Por ejemplo: mamá, postal, canción.</p>
        <p><strong>Palabras graves o llanas.</strong> Son aquellas cuya penúltima sílaba es tónica. Por ejemplo: mármol, galleta, pelota.</p>
        <p><strong>Palabras esdrújulas.</strong> Son aquellas cuya antepenúltima sílaba es tónica. Por ejemplo: brújula, página, teléfono.</p>
      </section>

      <div className="color-fondo">
        <p>También existen las palabras sobreesdrújulas, que son aquellas en las que alguna de las sílabas anteriores a la antepenúltima es tónica, pero se trata de los casos menos frecuentes en español, y siempre llevan tilde. Por ejemplo: dígamelo, explíqueselo, últimamente.</p>
        <p>Te recomendamos el siguiente video para reforzar tus conocimientos:</p>
      </div>

      <div className="centrar-video">
        <iframe width="700" height="400" src="https://www.youtube.com/embed/dfzlBAMVrBI?si=Ubmj8bntAyOw2x3M" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen></iframe>
      </div>

      <div className="color-fondo">
        <h3>¿Cuándo llevan tilde las palabras agudas, graves y esdrújulas?</h3>
        <p>Las reglas de acentuación forman parte de la ortografía de una lengua e indican dónde y cuándo debe colocarse la tilde o acento ortográfico. Es muy importante conocer estas reglas, dado que pueden distinguir significados: no es lo mismo decir depósito (sustantivo), deposito (verbo en primera persona del presente) o depositó (verbo en tercera persona del pretérito perfecto).</p>
        <p><strong>Palabras agudas</strong></p>
        <ol>
          <li>Llevan tilde las palabras agudas terminadas en n, s o vocal. Por ejemplo: canción, amarás, café.</li>
          <li>No llevan tilde las palabras agudas terminadas en n o s cuando son precedidas por otra consonante. Por ejemplo: robots, tictacs, zigzags.</li>
        </ol>
        <p><strong>Palabras graves o llanas</strong></p>
        <ol>
          <li>Llevan tilde las palabras graves que no terminen en n, s o vocal. Por ejemplo: árbol, flúor, hábil.</li>
          <li>Llevan tilde las palabras graves que terminan en s precedida de otra consonante. Por ejemplo: bíceps, cómics, fórceps.</li>
        </ol>
        <p><strong>Palabras esdrújulas</strong></p>
        <ol>
          <li>Siempre llevan tilde en la sílaba tónica correspondiente.</li>
          <li>Por ejemplo: imágenes, música, película.</li>
        </ol>
      </div>

      <div className="color-fondo">
        <p><strong>Palabras con diptongo o triptongo:</strong> Cuando la sílaba tónica contiene un diptongo o un triptongo, rigen las mismas reglas de acentuación y la tilde se coloca sobre la vocal abierta (estudié, huésped, murciélago). En el caso de que un diptongo esté compuesto por dos vocales cerradas, se coloca sobre la última vocal (interviú, cuídate, lingüística).</p>
      </div>

      <div className="color-fondo">
        <h3>Excepciones a las reglas de acentuación</h3>
        <p><strong>Palabras con hiato.</strong> Cuando la palabra presenta hiato de vocal abierta y vocal cerrada tónica, es obligatorio colocar tilde en esta última, sin importar la letra final de la palabra. Por ejemplo: maíz, caída, ataúd.</p>
        <p><strong>Palabras con tilde diacrítica.</strong> Cuando se utilizan los pronombres interrogativos y exclamativos es obligatorio colocar tilde para distinguirlos de sus respectivos pronombres relativos. Por ejemplo: cuánto, dónde, quiénes, cómo, cuándo.</p>
        <p><strong>Adverbios terminados en -mente.</strong> Cuando el adjetivo del que deriva el adverbio lleva tilde, esta se conserva en el mismo lugar. Por ejemplo: comúnmente, legalmente, higiénicamente.</p>

        <Quiz />
      </div>
    </>
  );
}
