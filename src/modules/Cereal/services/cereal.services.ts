import { dmmfToRuntimeDataModel } from "@prisma/client/runtime/client";
import prisma from "../../../confing/prisma"
import logger from "../../../lib/logger";
import { AppError } from "../../../utiles/AppError";
// <-----------------------------for user ----------------------------------------------->
export const allCereals = async()=>{
    const data =  await prisma.cereal.findMany();
    return data;
}
export const cerealvaritey = async(cerealId : string)=>{\
    if(!cerealId){
          logger.error(`invalid cerealId ${cerealId}`);
        throw new AppError("Invalid request", 400);
      
    }
    const data = await prisma.cereal.findUnique({
        where : {
            id : cerealId,
        },
        include : {
            varieites : {
                select : {
                    id : true,
                    varity_name : true,
                    image_url : true,
                }
            }
        }
    })
    return data;
}

// <-----------------------------for user ----------------------------------------------->

export const addCereal = async(cereal_name : string,image_url : string)=>{
const result = await prisma.cereal.create({
    data : {
        cereal_name : cereal_name,
        image_url : image_url
    }
})
return result;
}

export const updateCereal = async()=>{
    
}