import { Request,Response, NextFunction } from "express"
import { verifyAccessToken } from "../auth.utils";
import redisClient from "../../../confing/redis";
export const authenticate = async(req : Request, res : Response, next : NextFunction)=>{
    const authHeader = req.headers.authorization;
    if(!authHeader?.startsWith("Bearer")){
        throw new Error("Access token missing");
    }
    const accessToken = authHeader.split("")[1];
    const payload = await verifyAccessToken(accessToken);
    const exp = payload.exp;
    const isBlocked = await redisClient.exists(`token:${accessToken}`);
    if(!isBlocked){
        
    }
    req.user = payload;
    next();
}