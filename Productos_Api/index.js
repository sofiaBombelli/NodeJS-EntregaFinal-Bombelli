//http://localhost:3000/api/products
console.log("API de productos iniciada");


import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import productsRouter from "./src/routes/products.routes.js";
import authRouter from "./src/routes/auth.routes.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

//Middlewares Globales
app.use(cors());
app.use(bodyParser.json());
//---------------------------

//---- Antes de MiddleWare

//---- Rutas
app.use("/api/products", productsRouter);
app.use("/auth", authRouter);
console.log("Router de productos registrado");
console.log("Router de autenticación registrado");


//---- MiddleWare
//---- Error 404
app.use((req, res) => {
    res.status(404).json({
        message: "Ruta no encontrada"
    });
});



app.use((error, req, res, next) => {
    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "JSON incorrecto"
        });
    }

    console.error(error);

    res.status(500).json({
        message: "Error interno del servidor"
    });
});


//---- Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor iniciado en el puerto ${PORT}`);
});
