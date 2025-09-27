const express = require("express");
const app = express();

// Simple GET API
app.get("/hello", (req, res) => {``
  res.send("Hello World 🌍");
});

// Start server
app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});
