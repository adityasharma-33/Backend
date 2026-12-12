import { Request, Response,NextFunction } from "express";
import { AppError } from "../utiles/AppError";

const errorMiddleware = (
    err : Error,
    req : Request,
    res : Response,
    next : NextFunction
)=>{
    if(res.headersSent){
        return next(err);
    }

    const statusCode = err instanceof AppError ? err.statusCode : 500;
    const message = err instanceof AppError ? err.message : "Internal server error";

    console.log(err);
    return res.status(statusCode).json({
        success : false,
        message
    })
}
export default errorMiddleware