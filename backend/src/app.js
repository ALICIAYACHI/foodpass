const express = require("express");
const cors = require("cors");
const pool = require("./config/db");
const userRoutes = require("./routes/user.routes");
const ticketRoutes = require("./routes/ticket.routes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/users", userRoutes);

app.use("/api/tickets", ticketRoutes);

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("FoodPass API funcionando 🚀");
});

// Conexión a PostgreSQL
pool.connect()
  .then(() => {
    console.log("Conectado a PostgreSQL ✅");

    // Servidor SOLO se levanta si hay DB
    const PORT = 3000;
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });

  })
  .catch(err => {
    console.error("Error conexión DB ❌", err);
  });