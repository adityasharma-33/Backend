import { Request, Response,NextFunction } from "express";
import { error } from "node:console";

const errorMiddleware = (
    err : Error,
    req : Request,
    res : Response,
    next : NextFunction
)=>{
    if(res.headersSent){
        return next(err);
    }
    console.log(err);
    return res.status(500).json({
        success : false,
        message : "Internal server error"
    })
}
export default errorMiddleware