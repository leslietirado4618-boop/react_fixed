export default function Respuestasformularioayuda() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "80vh",
    }}>
      <div style={{
        backgroundImage: "url('/img/escuela.jpg')",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.3)",
        padding: "60px 80px",
        maxWidth: "700px",
        textAlign: "center",
      }}>
        <div style={{
          backgroundColor: "rgba(255,255,255,0.85)",
          padding: "30px 40px",
          borderRadius: "10px",
          fontSize: "1.5rem",
          color: "#363636",
          fontFamily: "Georgia, serif",
        }}>
          El registro se ha completado exitosamente, uno de nuestros asesores se pondrá en contacto por correo electrónico. ¡Gracias!
        </div>
      </div>
    </div>
  );
}
