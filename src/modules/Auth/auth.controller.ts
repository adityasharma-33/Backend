import { Request,Response,NextFunction } from "express";
import * as authService from './auth.services'



export const UserAuthentication = async(req: Request,res: Response,next:NextFunction)=>{
const {googleId,userid,email} = await authService.authenticationWithGoogle(req.body.token);

}

export const Logout = async(req : Request, res : Response, next :NextFunction )=>{

    const authHeader = req.headers.authorization;
    if(!authHeader?.startsWith("Bearer")){
        throw new Error("Access token missing");
    }
    const accessToken = authHeader.split("")[1];
    const expire = req.user?.exp;
    const logout_msg = await authService.logout(accessToken,expire);
    return res.status(200).json({
        success : true,
        message : logout_msg
    })
}

export const RefreshToken = async(req : Request, res : Response, next : NextFunction)=>{
const {newAccessToken,newRefreshToken} = await authService.refreshToken(req.body.refreshToken);
return res.status(200).json({
    newAccessToken,
    newRefreshToken
})
}