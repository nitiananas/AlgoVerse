const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve all files inside /client as static
app.use(express.static(path.join(__dirname, "../client")));

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(5500, () => {
  console.log(`AlgoVerse running on http://localhost:${5500}`);
});