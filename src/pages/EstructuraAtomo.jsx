export default function EstructuraAtomo() {
  return (
    <>
      <section className="color-fondo">
        <h1>Estructura del átomo</h1>
        <p>Te explicamos qué es la estructura de un átomo y cuáles son las partes que la componen. Además, la evolución del modelo atómico a lo largo del tiempo.</p>

        <figure className="centrar-imagen">
          <img src="/img/atomo.jpg" alt="Estructura atómica" style={{width: "450px"}} />
        </figure>

        <h2>¿Cuál es la estructura del átomo?</h2>
        <p>La estructura del átomo está formada por un núcleo, que contiene protones y neutrones, y una nube electrónica formada por electrones. Los protones, neutrones y electrones son partículas subatómicas que, a su vez, están formadas por partículas más pequeñas llamadas quarks.</p>
        <p>El átomo es la unidad básica de la materia y de los elementos químicos. La idea de que la materia está formada por átomos fue introducida por Demócrito de Abdera, influenciado por su mentor Leucipo, ambos filósofos griegos. Los átomos forman compuestos químicos esenciales para la vida y la industria, como la molécula de oxígeno (O₂) y el agua (H₂O).</p>
        <p>Los átomos son extremadamente pequeños y su estructura no tiene límites claros. Se pueden visualizar con un microscopio de efecto túnel y su tamaño está establecido mayormente por su nube electrónica.</p>
        <p>El radio atómico de un átomo es la distancia desde el núcleo hasta el último electrón. En la Tabla Periódica de los elementos químicos, el radio atómico disminuye si recorremos de izquierda a derecha un período.</p>
      </section>

      <div className="color-fondo">
        <h2>Núcleo atómico.</h2>
        <p>El núcleo atómico es la región central del átomo, compuesta por protones y neutrones. Representa la mayor parte de la masa del átomo, aunque su volumen es pequeño en comparación con el volumen total del átomo.</p>
        <p>Las partículas en el núcleo se mantienen juntas por la fuerte interacción nuclear, una de las fuerzas más poderosas del universo.</p>
        <p>✅ Al número de protones de un átomo se le denomina número atómico (Z). Los átomos de un mismo elemento químico tienen el mismo número atómico.</p>
        <p>Al número de protones más el número de neutrones de un átomo se le denomina número másico (A).</p>
        <p><strong>A = Z + N</strong></p>
        <p>donde N es el número de neutrones</p>
      </div>

      <div className="color-fondo">
        <h2>Nube electrónica</h2>
        <p>La nube electrónica rodea el núcleo atómico y ocupa el mayor volumen del átomo. Es donde se encuentran los electrones, que se organizan en diferentes niveles de energía alrededor del núcleo. Los electrones (carga negativa) son atraídos por los protones (carga positiva) a través de la fuerza electromagnética.</p>
        <p>Los electrones se comportan como ondas y como partículas. La nube electrónica es la región alrededor del núcleo ocupada por una densidad de carga negativa.</p>

        <h2>Partículas subatómicas</h2>
        <p>Las partículas subatómicas son las que constituyen al átomo y pueden ser:</p>
        <p>✅ <strong>Protones:</strong> Tienen carga eléctrica positiva y una masa de 1.6×10⁻²⁷ kg. Forman parte del núcleo atómico.</p>
        <p>✅ <strong>Neutrones:</strong> No tienen carga eléctrica. Tienen masa igual a 1.675×10⁻²⁷ kg. Forman el núcleo del átomo junto con los protones.</p>
        <p>✅ <strong>Electrones:</strong> Tienen carga negativa y una masa de 9.1×10⁻³¹ kg. Se encuentran alrededor del núcleo atómico y forman los distintos enlaces químicos.</p>
        <p>✅ <strong>Quarks:</strong> Son la partículas que componen los protones y los neutrones.</p>
        <p>✅ <strong>Fotón:</strong> Componen la radiación electromagnética. Según experimentos científicos, se cree que tienen masa cero y no tienen carga eléctrica.</p>
      </div>

      <div className="color-fondo">
        <h2>Evolución de la estructura del átomo</h2>
        <p>Desde épocas antiguas, varios estudiosos y científicos han intentado explicar la estructura del átomo mediante diferentes modelos atómicos:</p>
        <p>✅ <strong>Modelo de Demócrito (460 a.C.):</strong> Establece que los átomos son eternos, indivisibles, homogéneos, indestructibles e invisibles. Se diferencian en forma y tamaño pero no tienen estructura interna.</p>
        <p>✅ <strong>Modelo de Dalton (1803-1808):</strong> Describe al átomo como una unidad indivisible. Los átomos de un mismo elemento son iguales y tienen la misma masa y propiedades.</p>
        <p>✅ <strong>Modelo de Thomson (1904):</strong> Conocido como &ldquo;el budín con pasas&rdquo;. Describe al átomo como electrones incrustados en una región esférica positiva.</p>
        <p>✅ <strong>Modelo de Rutherford (1911):</strong> Describe al átomo como un núcleo con electrones girando a su alrededor. Establece que el núcleo concentra la carga positiva.</p>
        <p>✅ <strong>Modelo de Bohr (1913):</strong> Los electrones se mueven en órbitas circulares alrededor del núcleo y solo absorben o emiten energía en los saltos entre órbitas permitidas.</p>
        <p>✅ <strong>Modelo de Sommerfeld (1916):</strong> Los electrones se mueven alrededor del núcleo describiendo órbitas elípticas.</p>
        <p>✅ <strong>Modelo de Schrödinger (1926):</strong> Los electrones son ondas de materia con dualidad onda-partícula. Describe el átomo con nubes electrónicas.</p>
      </div>
    </>
  );
}
