import { useState } from "react";

function Footer() {
  const [nombre, setNombre] = useState("");
  const [enviado, setEnviado] = useState(false);

  const manejarEnvio = () => {
    if (nombre.trim() !== "") {
      setEnviado(true);
    }
  };

  return (
    <footer id="contacto" className="footer">
      <h3>⭐ ¿Cuál es tu aplicación favorita?</h3>

      {enviado ? (
        <p>
          Gracias por participar, {nombre} 🎉
        </p>
      ) : (
        <>
          <input
            type="text"
            placeholder="Escribe tu nombre"
            value={nombre}
            onChange={(e) =>
              setNombre(e.target.value)
            }
          />

          <button onClick={manejarEnvio}>
            Enviar
          </button>
        </>
      )}

      <p className="copyright">
        © 2025 Aplicaciones Móviles Populares
      </p>
    </footer>
  );
}

export default Footer;