const express = require("express");
const app = express();
const envelopesRouter = require('./envelopes');

// Use envelopes router
app.use('/envelopes', envelopesRouter);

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