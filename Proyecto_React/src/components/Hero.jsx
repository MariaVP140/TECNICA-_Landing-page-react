import { useState } from "react";

function Hero() {
  const [mensaje, setMensaje] = useState(
    "Descubre las aplicaciones móviles más populares del mundo"
  );

  const cambiarMensaje = () => {
    const mensajes = [
      "📱 Millones de personas las utilizan cada día",
      "🚀 La tecnología conecta al mundo",
      "⭐ ¿Cuál es tu aplicación favorita?"
    ];

    const aleatorio = Math.floor(Math.random() * mensajes.length);
    setMensaje(mensajes[aleatorio]);
  };

  return (
    <section id="inicio" className="hero">
      <h1>Las apps que cambiaron el mundo 🌍;</h1>

      <p>{mensaje}</p>

      <button onClick={cambiarMensaje}>
        Cambiar Mensaje
      </button>
    </section>
  );
}

export default Hero;