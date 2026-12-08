import * as productsModel from "../models/products.model.js";
const products = [
    { id: "1", name: "Teclado", price: 32000, stock: 25 },
    { id: "2", name: "Mouse", price: 15000, stock: 10 }
];

export const getAllProducts = async () => {
    return await productsModel.getAllProducts();
};

export const getProductById = async (id) => {
    return await productsModel.getProductById(id);
};

//---- Crear producto
export const createProduct = async (data) => {
    return await productsModel.createProduct(data);
};
//---- Eliminar Producto

export const deleteProduct = async (id) => {
    return await productsModel.deleteProduct(id);
};
//---- Validacion de producto
export const validateProduct = (data) => {
    if (!data) {
        return false;
    }

    const { name, price, stock } = data;

    return (
        typeof name === "string" &&
        name.trim() !== "" &&
        typeof price === "number" &&
        Number.isFinite(price) &&
        price >= 0 &&
        Number.isInteger(stock) &&
        stock >= 0
    );
};