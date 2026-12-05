import { Request,Response,NextFunction } from "express";
import * as authService from './auth.services'


const UserAuthentication = async(req: Request,res: Response,next:NextFunction)=>{
const {googleId,userid,email} = await authService.authenticationWithGoogle(req.body.token);

}