import jwt from "jsonwebtoken";
import { User } from "../models/UserModel.js";

export const isAuthenticated = async(req, res, next) => {
    try {
        // Mostrar o que chegou na requisição
        console.log("========== AUTH ==========");
        console.log("Cookies:", req.cookies);
        console.log("Authorization Header:", req.headers.authorization);

        let token = null;

        // Primeiro tenta pegar do cookie
        if (req.cookies && req.cookies.token) {
            token = req.cookies.token;
            console.log("Using token from Cookie");
        }

        // Se não houver cookie, pega do Authorization
        if (!token && req.headers.authorization) {
            if (req.headers.authorization.startsWith("Bearer ")) {
                token = req.headers.authorization.split(" ")[1];
                console.log("Using token from Authorization Header");
            }
        }

        if (!token) {
            console.log("❌ No token found");

            return res.status(401).json({
                success: false,
                message: "Please login first",
            });
        }

        console.log("Token:");
        console.log(token);

        console.log("JWT_SECRET exists:", !!process.env.JWT_SECRET);

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        console.log("Decoded Token:");
        console.log(decoded);

        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            console.log("❌ User not found");

            return res.status(401).json({
                success: false,
                message: "User not found",
            });
        }

        console.log("Authenticated User:");
        console.log(user.email);

        req.user = user;

        console.log("========== END AUTH ==========");

        next();

    } catch (error) {

        console.log("========== JWT ERROR ==========");
        console.log(error);
        console.log("Message:", error.message);
        console.log("Name:", error.name);
        console.log("========== END ERROR ==========");

        return res.status(401).json({
            success: false,
            message: error.message,
        });
    }
};