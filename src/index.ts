import dotenv from "dotenv";
dotenv.config();
import express from 'express';
import logger from "./lib/logger";
import errorMiddleware from "./middlewares/error.middleware";
const app = express();
const port = process.env.PORT;
app.use(express.json())


app.use(errorMiddleware);
app.listen(port,()=>{
    console.log(`server is running on port no ${port}`)
    logger.info("server running");

})