import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { configDotenv } from "dotenv";

configDotenv();


// It extends Express's Request type to allow a custom userId property.
declare global {
    namespace Express {
        interface Request {
            userId?: string;
        }
    }
}

export const userMiddleware = (req: Request, res: Response, next: NextFunction): void => {
    const jwt_sec = process.env.JWT_SECRET;
    if (!jwt_sec) {
        res.status(500).json({ msg: "Server configuration error: JWT_SECRET not configured" });
        return;
    }

    const authHeader = req.headers.authorization;
    if (!authHeader) {
        res.status(401).json({ msg: "Unauthorized: Token missing" });
        return;
    }

    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : authHeader.trim();

    try {
        const decoded = jwt.verify(token, jwt_sec) as { id?: string };
        if (decoded && decoded.id) {
            req.userId = decoded.id;
            next();
        } else {
            res.status(403).json({ msg: "Unauthorized: Invalid token payload" });
        }
    } catch {
        res.status(403).json({ msg: "Unauthorized: Token is invalid or expired" });
    }
};