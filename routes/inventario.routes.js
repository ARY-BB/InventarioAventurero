const express = require("express");
const router = express.Router();

const TIPOS_VALIDOS = ["ARMA", "ARMADURA", "CONSUMIBLE"];

let inventario = [
    { id: 1, nombre: "Poción de vida", tipo: "CONSUMIBLE", cantidad: 5, valor: 50 },
    { id: 2, nombre: "Espada de hierro", tipo: "ARMA", cantidad: 1, valor: 250 },
    { id: 3, nombre: "Escudo de madera", tipo: "ARMADURA", cantidad: 1, valor: 100 }
];

let siguienteId = 4;

// Obtener todos los objetos disponibles
router.get("/", (req, res) => {
    const disponibles = inventario.filter((item) => item.cantidad > 0);
    res.status(200).json(disponibles);
});

// Agregar un nuevo objeto
router.post("/", (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body;

    if (!nombre || typeof nombre !== "string" || nombre.trim() === "") {
        return res.status(400).json({ error: "El nombre es obligatorio." });
    }
    if (!TIPOS_VALIDOS.includes(tipo)) {
        return res.status(400).json({ error: "El tipo debe ser ARMA, ARMADURA o CONSUMIBLE." });
    }
    if (typeof cantidad !== "number" || Number.isNaN(cantidad) || cantidad <= 0) {
        return res.status(400).json({ error: "La cantidad debe ser mayor a cero." });
    }
    if (typeof valor !== "number" || Number.isNaN(valor) || valor < 0) {
        return res.status(400).json({ error: "El valor no puede ser negativo." });
    }

    const nuevoObjeto = {
        id: siguienteId++,
        nombre: nombre.trim(),
        tipo,
        cantidad,
        valor
    };

    inventario.push(nuevoObjeto);
    res.status(201).json(nuevoObjeto);
});

// Usar un objeto por ID
router.post("/:id/usar", (req, res) => {
    const idBuscado = Number(req.params.id);
    const indice = inventario.findIndex((item) => item.id === idBuscado);

    if (indice === -1) {
        return res.status(404).json({ error: "Objeto no encontrado." });
    }

    const objeto = inventario[indice];

    if (objeto.cantidad <= 0) {
        return res.status(400).json({ error: "No se puede utilizar un objeto con cantidad igual a cero." });
    }

    objeto.cantidad -= 1;

    if (objeto.cantidad === 0) {
        inventario.splice(indice, 1);
        return res.status(200).json({
            mensaje: "Objeto agotado y eliminado del inventario.",
            objetoEliminadoId: idBuscado
        });
    }

    res.status(200).json({
        mensaje: "Objeto utilizado correctamente.",
        objeto
    });
});

module.exports = router;