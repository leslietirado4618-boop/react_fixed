import { useState } from "react";

const RESPUESTAS_CORRECTAS = { 1: 0, 2: 2, 3: 1 };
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
      texto: "1. ¿Qué modal verb se usa para expresar habilidad en el presente?",
      opciones: ["Can", "Should", "Must"],
    },
    {
      id: 2,
      texto: "2. ¿Cuál es el negativo correcto de 'should'?",
      opciones: ["Don't should", "Shouldn't should", "Should not"],
    },
    {
      id: 3,
      texto: "3. ¿Qué modal verb expresa consejo u opinión?",
      opciones: ["Can", "Should", "May"],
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
            <button className="btn-enviar" style={{ display: "inline-block" }} onClick={() => enviar(pregunta.id)}>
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

export default function VerbosModales_InglesPrep() {
  return (
    <>
      <section className="color-fondo">
        <h1>Verbos modales en inglés</h1>
        <p>Los verbos modales en inglés, modal verbs (can, should, might), son verbos auxiliares que se utilizan junto a un verbo principal para expresar funciones tales como pedir permiso o expresar prohibición. Por ejemplo: <strong>Can</strong> I open the window? / ¿Puedo abrir la ventana?</p>
        <p>Los modal verbs no expresan acciones (play, run) sino actitudes, opiniones y juicios de valor del hablante.</p>
        <p>Por ejemplo: You <strong>must</strong> be very tired. / Debes estar muy cansado.</p>
      </section>

      <figure className="centrar-imagen">
        <img src="/img/verbos.webp" alt="verbos modales en ingles" style={{ width: "600px" }} />
      </figure>

      <div className="color-fondo">
        <p>Existen los verbos semi-modales (semi-modals), que si bien se comportan como modal verbs en cuanto a que expresan funciones y no acciones, no siguen la misma estructura gramatical. Los semi-modals son: ought to (debería), have to (tener que), need to (necesitar).</p>
        <p><strong>Atención:</strong> Muchos modal verbs no tienen un equivalente ni traducción al español. En su reemplazo, en español se utilizan una o más palabras para expresar lo mismo. Por ejemplo: Susan might be asleep. / Puede que Susan esté dormida.</p>
      </div>

      <div className="color-fondo">
        <h2>¿Para qué se utilizan los modal verbs?</h2>
        <h3>Características de los modal verbs</h3>
        <p>Los modal verbs no son verbos principales, ya que no expresan una acción (como sí lo hacen verbos como write, speak) sino una función (permiso, prohibición). Tampoco son auxiliares en un sentido estricto, ya que no se utilizan para formar los tiempos verbales.</p>
        <p>Los modal verbs tienen características únicas:</p>
        <ol>
          <li>Van siempre seguidos de infinitivo (sin to). Por ejemplo: They may help us. (Y no: They may to help us).</li>
          <li>Son invariables: no cambian según el sujeto. Por ejemplo: I can come. He can come.</li>
          <li>Forman el negativo con not. No utilizan auxiliares negativos. Por ejemplo: You should not go. (Y no: You don&apos;t should go).</li>
          <li>No se conjugan: no tienen presente, pasado ni futuro.</li>
          <li>No tienen infinitivo (to...) ni gerundio (-ing).</li>
        </ol>

        <h2>Lista de los modal verbs</h2>

        <h3>Can</h3>
        <p>Can se traduce como &ldquo;poder&rdquo;, &ldquo;saber&rdquo;. Se utiliza para expresar:</p>
        <ol>
          <li>Habilidad. Por ejemplo: She can speak several languages. / Ella sabe hablar varios idiomas.</li>
          <li>Permiso. Can I / we...? Por ejemplo: Can we leave now? / ¿Podemos irnos ahora?</li>
          <li>Favor. Can you...? o Can I have...? Por ejemplo: Can you help me with this exercise, please? / ¿Puedes ayudarme con este ejercicio, por favor?</li>
          <li>Ofrecimiento. Can I...? Por ejemplo: Can I help you with that? / ¿Te puedo ayudar con eso?</li>
        </ol>
        <p><strong>Atención:</strong> El negativo de can es can&apos;t (cannot). Por ejemplo: She can&apos;t speak any foreign languages. / Ella no sabe hablar ningún idioma extranjero.</p>
      </div>

      <div className="color-fondo">
        <h3>Could</h3>
        <p>Could se traduce como &ldquo;podría&rdquo; o &ldquo;poder&rdquo; en pasado, según el contexto. Se utiliza para expresar:</p>
        <ol>
          <li>Habilidad pasada. Es el pasado de can. Por ejemplo: I could swim very fast when I was a kid. / Podía nadar muy rápido cuando era niño.</li>
          <li>Permiso. Could I / we...? Es más amable y un poco más formal que utilizar can. Por ejemplo: Could we leave now? / ¿Podríamos irnos ahora?</li>
          <li>Favor. Could you...? o Could I have...? Por ejemplo: Could you help me with this exercise, please? / ¿Puedes ayudarme con este ejercicio, por favor?</li>
          <li>Posibilidad y conclusión lógica. Por ejemplo: She could be in the restroom. / Puede llegar a estar en el baño.</li>
          <li>Opiniones tentativas. Por ejemplo: I think we could try to find new clients. / Pienso que podríamos tratar de encontrar nuevos clientes.</li>
        </ol>
        <p><strong>Atención:</strong> El negativo de could es could not (couldn&apos;t). Por ejemplo: She couldn&apos;t speak any foreign languages when she was little.</p>
      </div>

      <div className="color-fondo">
        <h3>May</h3>
        <p>May se traduce como &ldquo;puede que&rdquo;, &ldquo;poder&rdquo;, &ldquo;quizás&rdquo;. Se utiliza para expresar:</p>
        <ol>
          <li>Posibilidad y probabilidad. El grado de probabilidad expresado por may es medio. Por ejemplo: It may snow. / Quizás nieve.</li>
          <li>Conclusión lógica. Por ejemplo: It may be Jenny at the door. / Quizás sea Jenny a la puerta.</li>
          <li>Permiso y ofrecimiento formal. May I / we...? o You may... Es la versión formal de can / could. Por ejemplo: May I enter? / ¿Podría entrar?</li>
        </ol>
        <p><strong>Atención:</strong> El negativo de may es may not. Por ejemplo: You may not enter yet. / No puedes entrar aún.</p>
      </div>

      <div className="color-fondo">
        <h3>Should</h3>
        <p>Should se traduce como &ldquo;debería&rdquo;. Se utiliza para expresar:</p>
        <ol>
          <li>Consejo u opinión. Expresa que lo dicho es una buena idea. Por ejemplo: You should take some rest. / Deberías descansar.</li>
          <li>Sugerencia. Should I / we...? Por ejemplo: Should we continue? / ¿Deberíamos continuar?</li>
          <li>Circunstancia esperada. Por ejemplo: In this season, we should find a hotel easily. / En esta temporada, deberíamos encontrar hotel rápidamente.</li>
          <li>Condición (inglés formal). Por ejemplo: Should you have any difficulties, do not hesitate to contact us. / Si tiene algún problema, no dude en contactarnos.</li>
        </ol>
        <p><strong>Atención:</strong> El negativo de should es should not (shouldn&apos;t). Por ejemplo: You shouldn&apos;t drink so much coffee a day. / No deberías beber tanto café por día.</p>

        <Quiz />
      </div>
    </>
  );
}
