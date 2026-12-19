import express from 'express'
import { UserProfile,UpdateProfile,DeleteAccount } from '../controller/user.controller';
import { authenticate } from '../../../middlewares/user.middleware';
const userRouter  = express.Router();

userRouter.get("/user",authenticate,UserProfile);
userRouter.patch("/user/update",authenticate,UpdateProfile);
userRouter.patch("/user/delete",authenticate,DeleteAccount);


export default userRouter;