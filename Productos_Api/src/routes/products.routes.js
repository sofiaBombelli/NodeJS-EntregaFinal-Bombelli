import { Router } from "express";
import {
    getAllProducts,
    getProductById,
    createProduct,
    deleteProduct
} from "../controllers/products.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";
const router = Router(); // agrupamos las rutas en un módulo

//Testeo inicial
/*
//---- obtener productos
router.get("/", (req, res) => {
    res.json({
        message: "Listado de productos"
    });
});


//---- Obtener un producto por ID
router.get("/:id", (req, res) => {
    res.json({
        message: "Obtener producto",
        id: req.params.id
    });
});

//---- Crear un producto
router.post("/create", (req, res) => {
    res.status(201).json({
        message: "Crear producto",
        product: req.body
    });
});

//---- Eliminar un producto
router.delete("/:id", (req, res) => {
    res.json({
        message: "Eliminar producto",
        id: req.params.id
    });
});*/  

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post("/create", createProduct);
router.delete("/:id", deleteProduct);
export default router;