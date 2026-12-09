import express from 'express'
// import { auth } from 'google-auth-library'
import { UserAuthentication, Logout, RefreshToken } from './auth.controller'
import { authenticate } from './middleware/authMiddleware'
const authRouter = express.Router()

authRouter.post("/login", UserAuthentication)
authRouter.post('/logout',authenticate,Logout)
authRouter.post('/refrestoken',RefreshToken)
authRouter.post('/profile',authenticate,);
authRouter.post('/update/profile',authenticate,)