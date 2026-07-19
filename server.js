const express = require("express");
const superheroes = require("./data");

const app = express();

app.use(express.json());

app.get("/superheroes", (req, res) => {
    res.json(superheroes);
});

app.post("/superheroes", (req, res) => {

    const nuevo = {
        id: superheroes.length + 1,
        nombre: req.body.nombre,
        universo: req.body.universo,
        poder: req.body.poder
    };

    superheroes.push(nuevo);

    res.status(201).json(nuevo);
});

app.listen(3000, () => {
    console.log("Servidor iniciado en http://localhost:3000");
});