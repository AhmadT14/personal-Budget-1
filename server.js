const express = require("express");
const app = express();
const envelopesRouter = require('./envelopes');
const transactionsRouter = require('./transactions');
app.use(express.json());


// Use envelopes router
app.use('/envelopes', envelopesRouter);
app.use('/transactions', transactionsRouter);


// Basic route
app.get("/", (req, res) => {
  res.send("Server is running!");
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});