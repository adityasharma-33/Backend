import express from 'express';
import { AllCereals,CerealById,AddCereals,AddCerealsVaritey,UpdateCereals,DeleteCereals,Get_Details_of_Cereal } from '../controller/cereal.controller';
import { authenticate } from '../../../middlewares/user.middleware';
import { validate } from '../../../middlewares/cereal.middleware';
import { AddCereals_Schema } from '../validation';

const cerealRouter = express.Router();
cerealRouter.get("/all/cereals",authenticate,AllCereals);
cerealRouter.get("/get/cereal-varitey",authenticate,CerealById);
cerealRouter.post("/add/cereal",validate(AddCereals_Schema),AddCereals)
