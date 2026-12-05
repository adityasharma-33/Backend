import express from 'express'
// import { auth } from 'google-auth-library'
const authRouter = express.Router()

authRouter.post("/login")
authRouter.post('/logout')
authRouter.post('/profile');
authRouter.post('/update/profile')