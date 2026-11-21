import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken"
import { configDotenv } from "dotenv";

configDotenv();

export const userMiddleware = (req:Request, res:Response, next:NextFunction) =>{
    

    const jwt_sec = process.env.JWT_SECRET;
    if(!jwt_sec){
        throw new Error("JWT environment variable is not set !!")
    }
    const token = req.headers.authorization;
    if(!token){
        throw new Error("You are not Signed up !!")
    }
    const decode = jwt.verify(token as string, jwt_sec)
    if(decode){
        //@ts-ignore
        req.userId = decode.id; // req.userId here means that we are creating a new property or field 
        // and giving ._id to it
        next()
    }else{
        res.status(403).json({
            msg : "You are not logged in"
        })
    }
}  