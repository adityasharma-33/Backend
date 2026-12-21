import { Request, Response } from "express";
import * as CerealServices from '../services/cereal.services'
import { AppError } from "../../../utiles/AppError";
import { AddCereals_Schema } from "../validation";
import { success } from "zod";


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
export const AddCerealsVaritey = async(req : Request, res : Response)=>{

}
export const UpdateCereals = async(req : Request, res : Response)=>{

}
export const DeleteCereals = async(req : Request, res : Response)=>{

}

export const Get_Details_of_Cereal = async(req : Request, res : Response)=>{

}