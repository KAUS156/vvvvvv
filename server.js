
const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

app.disable("x-powered-by");

// Security headers
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader(
    "Referrer-Policy",
    "strict-origin-when-cross-origin"
  );
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Permissions-Policy", "geolocation=()");
  next();
});

// Static files
app.use(express.static(ROOT));

// Homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(ROOT, "index.html"));
});

// 404 handler
app.use((req, res) => {
  res.status(404).send("404 - Page Not Found");
});

// Error handler
app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  if (res.headersSent) return next(err);

  res.status(500).send("Internal Server Error");
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Bihar Academic Battle running on port ${PORT}`);
});
