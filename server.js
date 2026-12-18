const express = require("express");
const path = require("path");
const releasesHandler = require("./website/api/releases");

const app = express();
const PORT = 3000;

app.get("/api/releases", (req, res) => releasesHandler(req, res));

app.use(express.static(path.join(__dirname, "website")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "website", "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
