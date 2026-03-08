const express = require("express");
const path = require("path");

const app = express();

// strona główna
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// plik CSS
app.get("/style.css", (req, res) => {
    res.sendFile("style.css", { root: __dirname });
});

// plik JavaScript
app.get("/script.js", (req, res) => {

    console.log("URL:", req.originalUrl);
    console.log("Protokół:", req.protocol);
    console.log("Ścieżka:", req.path);
    console.log("IP klienta:", req.ip);

    res.sendFile(path.join(__dirname, "script.js"));
});

// przykład pobierania pliku
app.get("/download", (req, res) => {
    res.attachment("plik.txt");
    res.send("To jest plik do pobrania");
});

app.listen(3000, () => {
    console.log("Serwer działa na porcie 3000");
});