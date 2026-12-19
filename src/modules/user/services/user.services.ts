import prisma from "../../../confing/prisma";
import logger from "../../../lib/logger";
import { AppError } from "../../../utiles/AppError";

export const GetProfile =async(userId : string)=>{
   if(!userId){
    throw new AppError("Invalid userId", 401);
   }
const profile = await prisma.user.findUnique({
    where : {
        id : userId
    }
})
return profile;
}


export const UpdateProfile  = async(userId : string)=>{
if(!userId){
    throw new AppError("Invalid userId", 401);
}
}


export const DeleteAccount = async(userId : string)=>{
if(!userId){
    throw new AppError("Invalid userId", 401);
}
const user = await prisma.user.update({
    where : {
        id : userId,
    },
    data : {
        deletedAt : new Date()
    }
})

return user;
}