const express = require("express");
const app = express();

// variables
let envelopes = [];
let totalBudget = 0;

app.use(express.json());

// Basic route
app.get("/", (req, res) => {
  res.send("Server is running!");
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

// POST requet
app.post("/envelopes", (req, res) => {
  const { title, budget } = req.body;
  const envelope = {
    ID: envelopes.length + 1,
    title,
    budget,
  };
  envelopes.push(envelope);
  res.status(201).send(envelope);
});

// retrieve all envelopes
app.get("/envelopes", (req, res) => {
  res.send(envelopes);
});

// retrieve a spesific envelope
app.get("/envelopes/:id", (req, res) => {
  const envelope = envelopes.find(
    (envelope) => envelope.ID === parseInt(req.params.id)
  );
  res.send(envelope);
});

// update a spesific envelope
app.put("/envelopes/:id/:value", (req, res) => {
  const envelope = envelopes.find(
    (envelope) => envelope.ID === parseInt(req.params.id)
  );
  const value = req.params.value;
  envelope.budget -= value;
  res.send(envelope);
});

// delete a spesific envelope
app.delete("/envelopes/:id", (req, res) => {
  const envelope = envelopes.find(
    (envelope) => envelope.ID === parseInt(req.params.id)
  );
  envelopes.splice(envelope, 1);
});

// transfer a value from one envelope to another.
app.post("/envelopes/transfer/:from/:to", (req, res) => {
  const envelope_one = envelopes.find(
    (envelope) => envelope.ID === parseInt(req.params.from)
  );
  const envelope_two = envelopes.find(
    (envelope) => envelope.ID === parseInt(req.params.to)
  );
  const amount = parseFloat(req.headers["x-transfer-amount"]);
  envelope_one.budget -= amount;
  envelope_two.budget += amount;
  res.json({ from: envelope_one, to: envelope_two });
});
