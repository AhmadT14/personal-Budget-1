const express = require("express");
const app = express();
const db = require('./db');

envelopeRouter = express.Router();
// POST requet
envelopeRouter.post("/", async (req, res) => {
  try {
    const { title, budget } = req.body;
    const query = `
      INSERT INTO envelopes (title, budget)
      VALUES ($1, $2)
      RETURNING *;
    `;
    const { rows } = await db.query(query, [title, Number(budget)]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error("Error inserting envelo:", err);
    res.status(500).json({ error: err.message });
  }
});


// retrieve all envelopes
envelopeRouter.get("/", async (req, res) => {
  try {
    const query = 'SELECT * FROM envelopes;';
    const { rows } = await db.query(query);
    res.status(200).json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error retrieving envelopes');
  }
});

// retrieve a spesific envelope
envelopeRouter.get("/:id", async (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: "Invalid ID" });
  }

  try {
    const query = `SELECT * FROM envelopes WHERE id = $1;`;
    const { rows } = await db.query(query, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "Envelope not found" });
    }

    res.status(200).json(rows[0]);
  } catch (err) {
    console.error("Error retrieving envelope:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});


// update a spesific envelope
envelopeRouter.put("/:id/:value", async (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: "Invalid ID" });
  }

  try {
    const query = `update envelopes set budget=budget - $2 where id=$1 RETURNING *;`;
    const { rows } = await db.query(query, [parseInt(req.params.id), parseInt(req.params.value)]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "Envelope not found" });
    }

    res.status(200).json(rows[0]);
  } catch (err) {
    console.error("Error updating envelope:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// delete a spesific envelope
envelopeRouter.delete("/:id", async (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({ error: "Invalid ID" });
  }
  try {
    const query = `delete from envelopes where id=$1 RETURNING *;`;
    const { rows } = await db.query(query, [parseInt(req.params.id)]);
    if (rows.length === 0) {
      return res.status(404).json({ error: "Envelope not found" });
    }
    res.status(200).json(rows[0]);
  } catch (err) {
    console.error("Error deleting envelope:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// transfer a value from one envelope to another.
envelopeRouter.post("/transfer/:from/:to", async (req, res) => {
  const id_one = parseInt(req.params.from);
  const id_two = parseInt(req.params.to);

  if (isNaN(id_one) || isNaN(id_two)) {
    return res.status(400).json({ error: "Invalid ID" });
  }
  try {
    const { rows: envelope_one } = await db.query(`select id, budget from envelopes where id= $1;`, [id_one]);
    const { rows: envelope_two } = await db.query(`select id, budget from envelopes where id= $1;`, [id_two]);
     if (envelope_one.length === 0 || envelope_two.length === 0) {
      return res.status(404).json({ error: "Envelope not found" });
    }
    const amount = parseFloat(req.headers["x-transfer-amount"]);
    const { rows: update_one } = await db.query(`update envelopes set budget=budget - $2 where id=$1 RETURNING *;`, [id_one, amount]);
    const { rows: update_two } = await db.query(`update envelopes set budget=budget + $2 where id=$1 RETURNING *;`, [id_two, amount]);
   
    res.status(200).json({ from: update_one[0], to: update_two[0] });
  } catch (err) {
    console.error("Error deleting envelope:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = envelopeRouter;