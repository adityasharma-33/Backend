import dotenv from "dotenv";
dotenv.config();

const env = {
PORT: process.env.PORT,
DATABASE_URL: process.env.DATABASE_URL,
REDIS_URL: process.env.REDIS_URL,
NODE_ENV : process.env.NODE_ENV,
GOOGLE_WEB_CLIENT_ID : process.env.GOOGLE_WEB_CLIENT_ID,
ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
REFRESH_TOKEN_SECRET : process.env.REFRESH_TOKEN_SECRET
}
export default env;