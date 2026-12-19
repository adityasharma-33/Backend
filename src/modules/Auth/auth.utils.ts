import { SignJWT, jwtVerify } from "jose";
import { createHash } from "crypto";
import { OAuth2Client } from "google-auth-library";
import env from "../../confing/env";

export const client = new OAuth2Client(env.GOOGLE_WEB_CLIENT_ID)

const accessSecret = new TextEncoder().encode(
  env.ACCESS_TOKEN_SECRET ?? process.env.JWT_SECRET
);
const refreshSecret = new TextEncoder().encode(
    env.REFRESH_TOKEN_SECRET
)

export const generateAccessToken = async (userId: string,email : string) => {
  return new SignJWT({ userId,email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(accessSecret);
};
export const generateRefreshToken = async(userId : string, email : string)=>{
return new SignJWT({userId,email})
.setProtectedHeader({alg:"HS256"})
.setIssuedAt()
.setExpirationTime("30d")
.sign(refreshSecret)
}

export const verifyAccessToken = async (token: string) => {
const {payload} = await jwtVerify(token,accessSecret,{algorithms : ['HS256']});
if(!payload){
  throw new Error("invalid accessToken")
}

  return payload;
};

export const verifyRefreshToken = async(token : string)=>{
  const {payload} = await jwtVerify(token,accessSecret,{algorithms : ['HS256']});
  if(!payload){
    throw new Error("invalid refreshToken ")
  }

  return payload;
}

export const hashToken = (token: string) => {
  return createHash("sha256")
    .update(token)
    .digest("hex");
};