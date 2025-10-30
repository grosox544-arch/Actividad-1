// =============================
// Backend - Moto Rápida
// Sistema de Gestión de Citas
// =============================

const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Base de datos temporal en memoria
let citas = [];

// RUTA GET - Obtener todas las citas
app.get('/api/citas', (req, res) => {
  res.json(citas);
});

// RUTA POST - Registrar una nueva cita
app.post('/api/citas', (req, res) => {
  const { nombre, modelo, servicio, fecha } = req.body;

  if (!nombre || !modelo || !servicio || !fecha) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
  }

  const nuevaCita = {
    id: uuidv4(),
    nombre,
    modelo,
    servicio,
    fecha,
    creadoEn: new Date()
  };

  citas.push(nuevaCita);
  res.status(201).json(nuevaCita);
});

// RUTA DELETE - Eliminar una cita
app.delete('/api/citas/:id', (req, res) => {
  const id = req.params.id;
  const index = citas.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Cita no encontrada' });
  }

  citas.splice(index, 1);
  res.json({ message: 'Cita eliminada correctamente' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor Moto Rápida corriendo en http://localhost:${PORT}`);
});
