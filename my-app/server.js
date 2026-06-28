const express = require("express");
const path = require("path");
const { matchOpportunity } = require("./matcher");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/match", (req, res) => {
  const description = (req.body.description || "").trim();

  if (!description) {
    return res.status(400).json({ error: "description is required" });
  }

  res.json(matchOpportunity(description));
});

app.listen(PORT, () => {
  console.log(`Genius lead matcher running on http://localhost:${PORT}`);
});
