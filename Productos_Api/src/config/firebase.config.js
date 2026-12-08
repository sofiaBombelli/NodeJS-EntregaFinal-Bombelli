import { initializeApp } from "firebase/app";//Inicializa Firebase.
import { getFirestore } from "firebase/firestore";
import dotenv from "dotenv";//Accede a los valores del .env

dotenv.config();// Carga las variables de entorno.

const firebaseConfig = {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    projectId: process.env.FIREBASE_PROJECT_ID,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);//Permite utilizar la base de datos desde otros módulos