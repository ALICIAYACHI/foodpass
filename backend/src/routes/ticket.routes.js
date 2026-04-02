const express = require("express");
const router = express.Router();
const pool = require("../config/db");


// ======================
// CREAR TICKET
// ======================
router.post("/create", async (req, res) => {
  try {
    const { user_id } = req.body;

    // Expira en 2 días
    const result = await pool.query(
      `INSERT INTO tickets (user_id, expires_at)
       VALUES ($1, NOW() + INTERVAL '2 days')
       RETURNING *`,
      [user_id]
    );

    res.json(result.rows[0]);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear ticket" });
  }
});


// ======================
// USAR TICKET
// ======================
router.post("/use", async (req, res) => {
  try {
    const { ticket_id } = req.body;

    const result = await pool.query(
      "SELECT * FROM tickets WHERE id = $1",
      [ticket_id]
    );

    const ticket = result.rows[0];

    if (!ticket) {
      return res.status(404).json({ error: "Ticket no existe" });
    }

    if (ticket.status !== "activo") {
      return res.status(400).json({ error: "Ticket ya usado o inválido" });
    }

    // Marcar como usado
    await pool.query(
      "UPDATE tickets SET status = 'usado' WHERE id = $1",
      [ticket_id]
    );

    res.json({ message: "Ticket válido ✅" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al usar ticket" });
  }
});

module.exports = router;