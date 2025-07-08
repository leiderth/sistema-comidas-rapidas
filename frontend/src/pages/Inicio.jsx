// src/pages/Inicio.jsx
import { useState } from 'react';

function Inicio() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Sistema de Comidas Rápidas</h1>
      <p>Bienvenido al sistema. Haz clic en el botón para probar el contador.</p>
      <button className="ui primary button" onClick={() => setCount(count + 1)}>
        Contador: {count}
      </button>
    </div>
  );
}

export default Inicio;
