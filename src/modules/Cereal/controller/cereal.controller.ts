import { Request, Response } from "express";
import * as CerealServices from '../services/cereal.services'
import { AppError } from "../../../utiles/AppError";
import { string, success } from "zod";
import logger from "../../../lib/logger";


//  <-----------------------------for user ----------------------------------------->
export const AllCereals = async(req : Request, res : Response)=>{
    const Cereals = await CerealServices.allCereals();
    res.status(200).json({
        success : true,
        message : "Fetch all the cereals",
        data : Cereals
    })
}

export const CerealById = async(req : Request, res : Response)=>{
    const {CerealId} = req.body;
    if(!CerealId){
        throw new AppError("Invalid request",400);
    }
    const Cereals = await CerealServices.cerealvaritey(CerealId);
    res.status(200).json({
        success : true,
        message : "fetch all varitey of cereals",
        data : Cereals
    })
}

// <---------------------------------for  admin----------------------------------------->

export const AddCereals = async(req : Request, res : Response)=>{
const {cereal_name, image_url} = req.body;
const Cereal = await CerealServices.addCereal(cereal_name,image_url);
res.status(200).json({
    success : true,
    message : "Cereal Added successfully ",
    data : Cereal
})
}
export const UpdateCereals = async(req : Request, res : Response)=>{
    const {cereal_name,image_url} = req.body;
    const cerealId = req.params.id;
    if(!cerealId || typeof cerealId !== 'string'){
        logger.error("cerealId is invalid")
        throw new AppError("Invalid request",400);
    }
const result = await CerealServices.updateCereal(cerealId,{cereal_name,image_url});
res.status(200).json({
    success : true,
    message : "Cereal updated successfully",
    data : result
})
}
export const DeleteCereals = async(req : Request, res : Response)=>{
const cerealId = req.params.id;
if(typeof cerealId !== "string" || !cerealId){
logger.error("cerealId is invalid")
throw new AppError("Invalid request",400);
}
const cereal = await CerealServices.deleteCereal(cerealId);
return res.status(200).json({
    success : true,
    message : "Cereal Deleted successfully",
    data :cereal
})
}

export const AddCerealsVaritey = async(req : Request, res : Response)=>{
    const {cereal_name,image_url} = await req.body;
    if(!cereal_name || !image_url){
        throw new AppError("Input fields are not correct, please check it ",400);
    }
    const result = await CerealServices.addCerealVaritey(cereal_name,image_url);
    res.status(200).json({
        success : true,
        message : "cereal varitey add successfully",
        data : result
    })
}
export const UpdateCerealVaritey = async(req : Request, res : Response)=>{
const varitey_id = req.params.id;
if(!varitey_id || varitey_id !== 'string'){
    logger.error("varitey_id is missing")
    throw new AppError("Invalid request",400);
}
const {varitey_name,image_url,quantity} = req.body; 
const varitey = await CerealServices.updateCerealVaritey(varitey_id,{varitey_name,image_url,quantity});
return res.status(200).json({
    success : true,
    message : "varitey updated successfully",
    data : varitey
})
}
export const UpdateCerealVaritey_Quantity = async(req : Request, res : Response)=>{
    const quantity =  Number(req.body.quantity);
    const variteyId = req.params.id;
    if(!variteyId || typeof variteyId !== 'string'){
        logger.error("Invalid variteyId");
        throw new AppError("Invalid request",400)
    }
  if (!Number.isFinite(quantity) || !Number.isInteger(quantity) || quantity < 0) {
    throw new AppError(
        "Invalid quantity. It must be a greater than 0.",
        400
    );
}
const result = await CerealServices.updateCerealVaritey_quantity(variteyId,quantity);
}

export const Get_Details_of_Cereal = async(req : Request, res : Response)=>{
const varitey_id = req.params.id;
if(!varitey_id || varitey_id !== 'string'){
logger.error("varitey_id is missing in Get_Details_of_Cereal");
throw new AppError("Invalid request",400);
}
const result = await CerealServices.get_details_of_cereal_varitey(varitey_id);
res.status(200).json({
    success : true,
    message : "fetch cereal varitey_details",
    data : result
})
}

export const DeleteCerealVaritey = async(req : Request, res : Response)=>{
    const variteyId = req.params.id;
    if(!variteyId || variteyId !== 'string'){
        logger.info("variteyId is missing in DeleteCerealVaritey");
        throw new AppError("Invalid request",400);
    }
    const result = CerealServices.deleteCerealVaritey(variteyId);
}