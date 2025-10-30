import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [pacientes, setPacientes] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    tratamiento: "",
    observaciones: ""
  });

  const API = "http://localhost:5001/api";

  useEffect(() => {
    const fetchPacientes = async () => {
      try {
        const res = await axios.get(`${API}/pacientes`);
        setPacientes(res.data);
      } catch (err) {
        console.error("Error al obtener pacientes:", err);
      }
    };
    fetchPacientes();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nombre || !form.telefono || !form.tratamiento) {
      alert("Completa los campos obligatorios");
      return;
    }

    try {
      const res = await axios.post(`${API}/pacientes`, form);
      setPacientes([...pacientes, res.data]);
      setForm({ nombre: "", telefono: "", tratamiento: "", observaciones: "" });
    } catch (err) {
      console.error("Error al registrar paciente:", err);
    }
  };

  const eliminarPaciente = async (id) => {
    try {
      await axios.delete(`${API}/pacientes/${id}`);
      setPacientes(pacientes.filter((p) => p.id !== id));
    } catch (err) {
      console.error("Error al eliminar paciente:", err);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "2rem auto", fontFamily: "Arial" }}>
      <h1>🦷 Sonrisa Perfecta - Gestión de Pacientes</h1>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: 8 }}
      >
        <input
          name="nombre"
          placeholder="Nombre completo"
          value={form.nombre}
          onChange={handleChange}
        />
        <input
          name="telefono"
          placeholder="Teléfono de contacto"
          value={form.telefono}
          onChange={handleChange}
        />
        <input
          name="tratamiento"
          placeholder="Tratamiento requerido"
          value={form.tratamiento}
          onChange={handleChange}
        />
        <input
          name="observaciones"
          placeholder="Observaciones (opcional)"
          value={form.observaciones}
          onChange={handleChange}
        />
        <button type="submit">Registrar Paciente</button>
      </form>

      <h2 style={{ marginTop: 30 }}>Pacientes Registrados</h2>
      <ul>
        {pacientes.map((p) => (
          <li key={p.id}>
            <strong>{p.nombre}</strong> — {p.telefono} — {p.tratamiento}
            {p.observaciones && ` — ${p.observaciones}`}
            <button
              onClick={() => eliminarPaciente(p.id)}
              style={{ marginLeft: 10 }}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
