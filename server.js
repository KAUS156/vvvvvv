
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.disable("x-powered-by");

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Permissions-Policy", "geolocation=()");
  next();
});

app.use(express.static(__dirname));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"), (err) => {
    if (err && !res.headersSent) {
      res.status(404).send("Page not found");
    }
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Bihar Academic Battle running on port ${PORT}`);
});
