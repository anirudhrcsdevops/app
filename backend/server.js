const express = require("express");
const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
  res.json({
    message: "Backend running on EKS",
    service: "backend-api"
  });
});

app.get("/health", (req, res) => {
  res.send("OK");
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});