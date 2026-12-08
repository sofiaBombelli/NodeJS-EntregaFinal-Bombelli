import { db } from "../config/firebase.config.js";
import { collection, getDocs, doc, getDoc, addDoc , deleteDoc } from "firebase/firestore";

const productsCollection = collection(db, "products");

//---- Obtener todos los productos
export const getAllProducts = async () => {
    const snapshot = await getDocs(productsCollection);

    return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
    }));
};
//---- Obtener un producto por id
export const getProductById = async (id) => {
    const docRef = doc(db, "products", id);
    const snapshot = await getDoc(docRef);

    if (!snapshot.exists()) {
        return null;
    }

    return {
        id: snapshot.id,
        ...snapshot.data()
    };
};

//---- Crear producto
export const createProduct = async (data) => {
    const docRef = await addDoc(productsCollection, data);

    return {
        ...data,
        id: docRef.id
    };
};

//---- Borrar producto
export const deleteProduct = async (id) => {
    const docRef = doc(db, "products", id);
    const snapshot = await getDoc(docRef);

    if (!snapshot.exists()) {
        return false;
    }

    await deleteDoc(docRef);

    return true;
};