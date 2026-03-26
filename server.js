import express from "express";
import dogFacts from "./dog_facts.js";

const app = express();
const PORT = process.env.PORT || 3000;

// simple helper: always return same JSON shape
function sendFacts(res, facts) {
  res.json({
    facts,
    success: true
  });
}

app.get("/", (req, res) => {
  res.type("text").send("Dog Facts API is running. Try GET /facts");
});

app.get("/facts", (req, res) => {
  const { number } = req.query;

  // if number isn't provided, return all facts
  if (number === undefined) {
    return sendFacts(res, dogFacts);
  }

  // validate number
  const n = Number(number);

  // must be an integer
  if (!Number.isInteger(n)) {
    return res.status(400).json({
      facts: [],
      success: false,
      error: 'Query parameter "number" must be an integer.'
    });
  }

  // must be >= 1
  if (n < 1) {
    return res.status(400).json({
      facts: [],
      success: false,
      error: '"number" must be at least 1.'
    });
  }

  // must not exceed available facts
  if (n > dogFacts.length) {
    return res.status(400).json({
      facts: [],
      success: false,
      error: `"number" must be <= ${dogFacts.length}.`
    });
  }

  return sendFacts(res, dogFacts.slice(0, n));
});

// basic 404 for any other route
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Route not found"
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});