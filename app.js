const express = require("express");
const inventarioRoutes = require("./routes/inventario.routes");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/api/inventario", inventarioRoutes);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});