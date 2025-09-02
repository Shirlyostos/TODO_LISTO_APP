import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tareas, setTareas] = useState(() => {
    const saved = localStorage.getItem("tareas");
    return saved ? JSON.parse(saved) : [];
  });
  const [nuevaTarea, setNuevaTarea] = useState("");
  const [editando, setEditando] = useState(null);
  const [textoEditado, setTextoEditado] = useState("");

  useEffect(() => {
    localStorage.setItem("tareas", JSON.stringify(tareas));
  }, [tareas]);

  const agregarTarea = () => {
    if (nuevaTarea.trim() === "") return;
    setTareas([...tareas, { id: Date.now(), texto: nuevaTarea, completada: false }]);
    setNuevaTarea("");
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  };

  const editarTarea = (id, nuevoTexto) => {
    setTareas(
      tareas.map((t) =>
        t.id === id ? { ...t, texto: nuevoTexto } : t
      )
    );
    setEditando(null);
    setTextoEditado("");
  };

  const toggleCompletada = (id) => {
    setTareas(
      tareas.map((t) =>
        t.id === id ? { ...t, completada: !t.completada } : t
      )
    );
  };

  return (
    <div className="app-container">
      <h1>🌸 Mi Lista De Tareas🌸</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Escribe una tarea..."
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
        />
        <button onClick={agregarTarea}>➕ Agregar</button>
      </div>

      <div className="todo-box">
        <ul>
          {tareas.map((tarea) => (
            <li key={tarea.id} className={tarea.completada ? "completada" : ""}>
              {editando === tarea.id ? (
                <>
                  <input
                    type="text"
                    value={textoEditado}
                    onChange={(e) => setTextoEditado(e.target.value)}
                  />
                  <button onClick={() => editarTarea(tarea.id, textoEditado)}>💾 Guardar</button>
                </>
              ) : (
                <>
                  <span>{tarea.texto}</span>
                  <div className="btns">
                    <button onClick={() => toggleCompletada(tarea.id)}>✅</button>
                    <button onClick={() => { setEditando(tarea.id); setTextoEditado(tarea.texto); }}>✏️</button>
                    <button onClick={() => eliminarTarea(tarea.id)}>❌</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
