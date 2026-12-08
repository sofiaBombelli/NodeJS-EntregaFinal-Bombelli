import * as authService from "../services/auth.service.js";
export const login = (req, res) => {
    try {
        const { email, password } = req.body || {};

        const token = authService.login(email, password);

        if (!token) {
            return res.status(401).json({
                message: "Login incorrecto"
            });
        }

        res.json({
            message: "Login exitoso!",
            token: token
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Error de autenticación"
        });
    }
};