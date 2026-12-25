import express from 'express';
import { AllCereals,CerealById,AddCereals,AddCerealsVaritey,UpdateCereals,DeleteCereals,Get_Details_of_Cereal, UpdateCerealVaritey, UpdateCerealVaritey_Quantity } from '../controller/cereal.controller';
import { authenticate } from '../../../middlewares/user.middleware';
import { validate } from '../../../middlewares/cereal.middleware';
import { AddCereals_Schema,Cereal_Varitey_Schema,Cereal_Varitey_Update_Schema, UpdateCereals_Schema } from '../validation';
import { deleteCerealVaritey, updateCerealVaritey } from '../services/cereal.services';

const cerealRouter = express.Router();
cerealRouter.get("/all/cereals",authenticate,AllCereals);
cerealRouter.get("/cereals/:id",authenticate,CerealById)
cerealRouter.post("/add/cereal",AddCereals)
cerealRouter.patch("/update/cereal/:id",validate(UpdateCereals_Schema),UpdateCereals)
cerealRouter.delete("/delete/cereal",DeleteCereals)

cerealRouter.post("/add/cereal/varitey",validate(AddCereals_Schema),AddCerealsVaritey)
cerealRouter.post("/update/cereal/varitey/:id",validate(Cereal_Varitey_Schema),UpdateCerealVaritey);
cerealRouter.patch("/update/cereal/varitey/quantity/:id",validate(Cereal_Varitey_Update_Schema),UpdateCerealVaritey_Quantity);
cerealRouter.delete("/get/cereal/varitey/details/:id",authenticate,Get_Details_of_Cereal);
cerealRouter.delete("/delete/cereal/varitey/:id",deleteCerealVaritey);

