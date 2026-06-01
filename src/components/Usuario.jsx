import { useState } from "react";

function Usuario() {
  const [nombre, setNombre] = useState("");

  return (
    <div>
      <h2>Ejemplo de useState</h2>

      <input
        type="text"
        placeholder="Escribe tu nombre"
        onChange={(e) => setNombre(e.target.value)}
      />

      <p>Hola {nombre}</p>
    </div>
  );
}

export default Usuario;