import { SignJWT, jwtVerify } from "jose";
import { createHash } from "crypto";
import { OAuth2Client } from "google-auth-library";

export const client = new OAuth2Client(process.env.GOOGLE_WEB_CLIENT_ID)

const accessSecret = new TextEncoder().encode(
  process.env.JWT_SECRET!
);
const refreshSecret = new TextEncoder().encode(
    process.env.REFRESH_TOKEN_SECRET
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
.setExpirationTime("7d")
.sign(refreshSecret)
}

// export const verifyToken = async (token: string) => {
//   const { payload } = await jwtVerify(token, secret, {
//     algorithms: ["HS256"],
//   });

//   return payload;
// };


export const hashToken = (token: string) => {
  return createHash("sha256")
    .update(token)
    .digest("hex");
};