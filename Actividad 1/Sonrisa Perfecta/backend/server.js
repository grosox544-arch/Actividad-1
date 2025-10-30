const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

let pacientes = [];

// Obtener todos los pacientes
app.get("/api/pacientes", (req, res) => {
  res.json(pacientes);
});

// Registrar un nuevo paciente
app.post("/api/pacientes", (req, res) => {
  const { nombre, telefono, tratamiento, observaciones } = req.body;
  if (!nombre || !telefono || !tratamiento) {
    return res.status(400).json({ error: "Faltan datos obligatorios." });
  }
  const nuevoPaciente = {
    id: uuidv4(),
    nombre,
    telefono,
    tratamiento,
    observaciones,
    creadoEn: new Date(),
  };
  pacientes.push(nuevoPaciente);
  res.status(201).json(nuevoPaciente);
});

// Eliminar un paciente
app.delete("/api/pacientes/:id", (req, res) => {
  const { id } = req.params;
  const index = pacientes.findIndex((p) => p.id === id);
  if (index === -1)
    return res.status(404).json({ error: "Paciente no encontrado" });
  pacientes.splice(index, 1);
  res.json({ message: "Paciente eliminado correctamente" });
});

app.listen(PORT, () =>
  console.log(`✅ Servidor Sonrisa Perfecta corriendo en http://localhost:${PORT}`)
);
