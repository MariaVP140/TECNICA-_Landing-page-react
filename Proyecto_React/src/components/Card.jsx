import { useState } from "react";

function Card({ app }) {
  const [verMas, setVerMas] = useState(false);

  return (
    <div className="card">
      <div className="emoji">{app.emoji}</div>

      <h3>{app.nombre}</h3>

      <span className="categoria">
        {app.categoria}
      </span>

      <p>{app.descripcion}</p>

      {verMas && (
        <p className="extra">
          👥 {app.usuarios}
        </p>
      )}

      <button
        onClick={() => setVerMas(!verMas)}
      >
        {verMas ? "Ocultar" : "Ver más"}
      </button>
    </div>
  );
}

export default Card;