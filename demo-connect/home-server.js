const express = require("express");
const path = require("path");

const app = express();

// Serve all static files (HTML, CSS, JS, images)
app.use(express.static(path.join(__dirname)));

// Main route → serve homepage
app.get("/men", (req, res) => {
    res.sendFile(path.join(__dirname, "mens.html"));
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
