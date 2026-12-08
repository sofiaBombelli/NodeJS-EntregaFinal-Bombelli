import * as productsService from "../services/products.service.js";

//---- Obtener todos los productos
export const getAllProducts = async (req, res) => {
    try {
        const products = await productsService.getAllProducts();

        res.json(products);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error al obtener los productos"
        });
    }
};

//---- Obtener 1 producto
export const getProductById = async (req, res) => {
    try {
        const product = await productsService.getProductById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Producto no encontrado"
            });
        }

        res.json(product);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error al obtener el producto"
        });
    }
};


//---- Crear producto
export const createProduct = async (req, res) => {
    try {
        console.log("Validación:", productsService.validateProduct(req.body));
        if (!productsService.validateProduct(req.body)) {
            return res.status(400).json({
                message: "Datos del producto incorrectos"
            });
        }

        const { name, price, stock } = req.body;

        const product = await productsService.createProduct({
            name,
            price,
            stock
        });

        res.status(201).json(product);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error al crear el producto"
        });
    }
};

//---- Eliminar producto
export const deleteProduct = async (req, res) => {
    try {
        const deleted = await productsService.deleteProduct(req.params.id);

        if (!deleted) {
            return res.status(404).json({
                message: "Producto no encontrado"
            });
        }

        res.json({
            message: "Producto eliminado correctamente"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error al eliminar el producto"
        });
    }
};