const express = require("express");
const app = express();
const db = require('./db');

transactionRouter = express.Router();

// POST transaction
transactionRouter.post("/", async (req, res) => {
    try {
        const { payment_amount, envelope_id } = req.body;
        const insert_query = `
      INSERT INTO transactions (payment_amount, envelope_id)
      VALUES ($1, $2)
      RETURNING *;
    `;
        update_query = `
UPDATE envelopes e
SET budget = e.budget - $1
FROM transactions t
WHERE e.id = t.envelope_id
  AND e.id = $2;`

        const { rows } = await db.query(insert_query, [payment_amount, envelope_id]);
        await db.query(update_query, [payment_amount, envelope_id]);
        res.status(201).json(rows[0]);
    } catch (err) {
        console.error("Error inserting transaction:", err);
        res.status(500).json({ error: err.message });
    }
});

// retrieve all transations
transactionRouter.get("/", async (req, res) => {
    try {
        const query = 'SELECT * FROM transactions;';
        const { rows } = await db.query(query);
        res.status(200).json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error retrieving transactions');
    }
});

// retrieve a spesific transaction
transactionRouter.get("/:payment_recipient", async (req, res) => {
    const payment_recipient = parseInt(req.params.payment_recipient);

    if (isNaN(payment_recipient)) {
        return res.status(400).json({ error: "Invalid payment_recipient" });
    }

    try {
        const query = `SELECT * FROM transactions WHERE payment_recipient = $1;`;
        const { rows } = await db.query(query, [payment_recipient]);

        if (rows.length === 0) {
            return res.status(404).json({ error: "transaction not found" });
        }

        res.status(200).json(rows[0]);
    } catch (err) {
        console.error("Error retrieving transaction:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

// update a spesific transaction
transactionRouter.put("/:payment_recipient/:payment_amount", async (req, res) => {
    const payment_recipient = parseInt(req.params.payment_recipient);
    const payment_amount = parseInt(req.params.payment_amount);

    if (isNaN(payment_recipient)) {
        return res.status(400).json({ error: "Invalid payment_recipient" });
    }

    try {
        const envelope_id_query = `SELECT envelope_id FROM transactions WHERE payment_recipient = $1;`;
        const payment_amount_query = `SELECT payment_amount FROM transactions WHERE payment_recipient = $1;`;
        const update_transactions_query = `update transactions set payment_amount=$2 where payment_recipient=$1 
        RETURNING *;`;

        const update_budget_query = `
UPDATE envelopes e
SET budget = e.budget - $2 + $3
FROM transactions t
WHERE e.id = t.envelope_id
  AND e.id = $1;`

        const { rows: envelope_id } = await db.query(envelope_id_query, [parseInt(req.params.payment_recipient)]);
        const { rows: payment_amount } = await db.query(payment_amount_query, [parseInt(req.params.payment_recipient)]);
        const { rows: transactions } = await db.query(update_transactions_query, [parseInt(req.params.payment_recipient), parseInt(req.params.payment_amount)]);

        const old_payment_amount = payment_amount[0].payment_amount;

        const { rows: budget } = await db.query(update_budget_query, [envelope_id[0].envelope_id, parseInt(req.params.payment_amount), old_payment_amount]);

        if (transactions.length === 0) {
            return res.status(404).json({ error: "transaction not found" });
        }

        res.status(200).json(transactions[0]);
    } catch (err) {
        console.error("Error updating transaction:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

// delete a spesific transaction
transactionRouter.delete("/:payment_recipient", async (req, res) => {
    const payment_recipient = parseInt(req.params.payment_recipient);

    if (isNaN(payment_recipient)) {
        return res.status(400).json({ error: "Invalid payment_recipient" });
    }
    try {
        const query = `delete from transactions where payment_recipient=$1 RETURNING *;`;
        const { rows } = await db.query(query, [parseInt(req.params.payment_recipient)]);
        if (rows.length === 0) {
            return res.status(404).json({ error: "transaction not found" });
        }
        res.status(200).json(rows[0]);
    } catch (err) {
        console.error("Error deleting transaction:", err);
        res.status(500).json({ error: "Internal server error" });
    }
});

module.exports = transactionRouter;