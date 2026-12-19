import { Request,Response,NextFunction } from "express";
import * as  userService from "../services/user.services"
import { AppError } from "../../../utiles/AppError";


export const UserProfile = async(req : Request,res : Response)=>{
    if(!req.user?.userId){
        throw new AppError("Invlaid request", 401);
    }
    const userId = req.user?.userId;
const profile = await  userService.GetProfile(userId);
return res.status(200).json({
    success : true,
    message : "User data fetch successfully",
    data : {
        profile
    }
})
}

export const UpdateProfile = async(req : Request, res : Response)=>{
       if(!req.user?.userId){
        throw new AppError("Invlaid request", 401);
    }
    const userId = req.user?.userId;
    const user = await userService.UpdateProfile(userId);
    return res.status(201).json({
        success : true,
        message : "Profile Updated Successfully",
        data : {
            user
        }
    })
}

export const DeleteAccount = async(req : Request, res : Response)=>{
    if(!req.user?.userId){
        throw new AppError("Invlaid request", 401);
    }
    const userId = req.user?.userId;
    const user = await userService.DeleteAccount(userId);
    return res.status(200).json({
        success : true,
        message : "Account Deleted Successfully",
        data : {
            user
        }
    })
}

export const 