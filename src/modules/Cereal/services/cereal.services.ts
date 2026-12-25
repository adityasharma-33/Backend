import { dmmfToRuntimeDataModel } from "@prisma/client/runtime/client";
import prisma from "../../../confing/prisma"
import logger from "../../../lib/logger";
import { AppError } from "../../../utiles/AppError";
import { UpdateCerealData, UpdateCerealVariteyData } from "../types/cereal.types";
// <-----------------------------for user ----------------------------------------------->
export const allCereals = async()=>{
    const data =  await prisma.cereal.findMany();
    return data;
}
export const cerealvaritey = async(cerealId : string)=>{
    if(!cerealId){
          logger.error(`invalid cerealId ${cerealId}`);
        throw new AppError("Invalid request", 400);
      
    }
    const data = await prisma.cereal.findUnique({
        where : {
            id : cerealId,
            isDeleted : false
        },
        include : {
            varieites : {
                where  : {
                    isDeleted : false
                },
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

// <-----------------------------for admin ----------------------------------------------->
export const addCereal = async(cereal_name : string, image_url : string)=>{

    const result = await prisma.cereal.create({
        data : {
            cereal_name,
            image_url
        }
    })
    return result;

}
export const updateCereal = async(cerealId : string,data : UpdateCerealData)=>{
    const result = await prisma.cereal.update({
        where : {
            id : cerealId,
        },
        data 
    });
    return result;
}
export const deleteCereal = async(cerealId : string)=>{
    const cereal = await prisma.cereal.update({
        where : {
            id : cerealId,
        },
        data : {
            isDeleted : true
        }

    })
    return cereal;
}

export const addCerealVaritey = async(cereal_name : string,image_url : string)=>{
const result = await prisma.cereal.create({
    data : {
        cereal_name : cereal_name,
        image_url : image_url
    }
})
return result;
}
export const updateCerealVaritey = async(cerealId : string, data : UpdateCerealVariteyData)=>{
    
    const cereal = await prisma.cereal.update({
        where : {
            id : cerealId,
        },
        data : {
           data
        }
    })
    return cereal;
}

export const updateCerealVaritey_quantity = async (
    variteyId: string,
    quantity: number
) => {
    const cereal = await prisma.varitey.update({
        where: {
            id: variteyId,
        },
        data: {
            quantity,
        },
    });

    return cereal;
};

export const get_details_of_cereal_varitey = async(varitey_id : string)=>{
const result = await prisma.varitey.findUnique({
    where : {
        id : varitey_id,
        isDeleted : false
    }
});
return result;
}
export const deleteCerealVaritey = async(variteyId : string)=>{
    const varitey = await prisma.varitey.update({
        where : {
            id : variteyId,
        },
        data : {
            isDeleted : true
        }
    })
    return varitey;
}