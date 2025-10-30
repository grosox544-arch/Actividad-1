import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [citas, setCitas] = useState([]);
  const [form, setForm] = useState({ nombre: "", modelo: "", servicio: "", fecha: "" });
  const API = "http://localhost:5000/api";

  useEffect(() => {
    const fetchCitas = async () => {
      const res = await axios.get(`${API}/citas`);
      setCitas(res.data);
    };
    fetchCitas();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post(`${API}/citas`, form);
    setCitas([...citas, res.data]);
    setForm({ nombre: "", modelo: "", servicio: "", fecha: "" });
  };

  const eliminarCita = async (id) => {
    await axios.delete(`${API}/citas/${id}`);
    setCitas(citas.filter((c) => c.id !== id));
  };

  return (
    <div style={{ maxWidth: 600, margin: "2rem auto", fontFamily: "Arial" }}>
      <h1> Moto Rápida - Gestión de Citas</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <input name="nombre" placeholder="Nombre del cliente" value={form.nombre} onChange={handleChange} />
        <input name="modelo" placeholder="Modelo de moto" value={form.modelo} onChange={handleChange} />
        <input name="servicio" placeholder="Servicio solicitado" value={form.servicio} onChange={handleChange} />
        <input name="fecha" type="date" value={form.fecha} onChange={handleChange} />
        <button type="submit">Agregar Cita</button>
      </form>

      <h2 style={{ marginTop: 30 }}>Citas Programadas</h2>
      <ul>
        {citas.map((c) => (
          <li key={c.id}>
            {c.nombre} — {c.modelo} — {c.servicio} — {c.fecha}
            <button onClick={() => eliminarCita(c.id)} style={{ marginLeft: 10 }}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
