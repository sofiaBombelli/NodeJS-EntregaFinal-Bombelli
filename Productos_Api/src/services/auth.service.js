import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const user = {
    email: "admin@test.com",
    password: "1234"
};
// Password, token y vencimiento
export const login = (email, password) => {
    if (email !== user.email || password !== user.password) {
        return null;
    }

    const token = jwt.sign(
        { email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    return token;
};