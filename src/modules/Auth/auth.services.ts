
import prisma from '../../confing/prisma';
import logger from '../../lib/logger';
import { verifyGoogleToken } from './google-auth.services'
import { TokenPayload } from 'google-auth-library';
import { generateAccessToken, generateRefreshToken,hashToken, verifyRefreshToken } from './auth.utils';
import redisClient from '../../confing/redis';
import { AppError } from '../../utiles/AppError';



// -----------------------------main sevices--------------------------------------------------------- 

export const authenticationWithGoogle = async(idToken : string)=>{

const googleUser = await verifyGoogleToken(idToken);

const {userId,email}  = await findOrCreateUser(googleUser);
const tokens = await generateTokenPair(userId,email)
await createSession(userId, tokens.refreshToken)

const user = {
    userId,
    email,
}
return {
    user,
    accessToken : tokens.accessToken,
    refreshToken : tokens.refreshToken

}
 

}

export const logout = async(token : string, expire : number)=>{
const remainingTime = expire - Math.floor(Date.now() / 1000);
await redisClient.set(`token ${token}`,'Blocked');
await redisClient.set(`token ${token}`,remainingTime) 
return ("user logout successfully");


}


export const refreshToken = async(reftoken : string)=>{
const payload =  await verifyRefreshToken(reftoken);
const incomingTokenHash = hashToken(reftoken);
const session = await prisma.session.findUnique({
    where : {
        refreshTokenHash : reftoken
    },
    include : {
        user : true
    }
})
if(!session){
    throw new Error("invalid reffres token");
}

   const newAccessToken = await generateAccessToken(
      session.user.id,
      session.user.email
    );

     // 6. Generate new refresh token
    const newRefreshToken = await generateRefreshToken(  session.user.id,session.user.email);
    const newRefreshTokenHash = hashToken(newRefreshToken);

    const updateRefToken = await prisma.session.updateMany({
        where : {
            id : session.id
        },
        data : {
            refreshTokenHash : newRefreshTokenHash
        }
    })

    return {newAccessToken,newRefreshToken};


}






// --------------------------------------sub services---------------------------------------------------

const findOrCreateUser = async(googleUser : TokenPayload)=>{
  const providerAccountId = googleUser.sub;
  const email = googleUser.email;

  if(!providerAccountId || !email){
    throw new AppError("Invalid Google account", 401);
  }

  const existingAccount = await prisma.account.findUnique({
    where: {
      provider_provideAccountId: {
        provider: "google",
        provideAccountId: providerAccountId,
      },
    },
    include: {
      user: true,
    },
  });

  const user = await prisma.$transaction(async (tx)=>{
    if(existingAccount){
        return existingAccount.user;
    }

    let existingUser = await tx.user.findUnique({
        where : {
            email
        }
    });

    if(!existingUser){
        existingUser = await tx.user.create({
            data : {
                name : googleUser.name ?? email.split("@")[0],
                email
            }
        });
    }

    await tx.account.create({
        data : {
            userId : existingUser.id,
            provider : "google",
            provideAccountId : providerAccountId
        },
    });

    logger.info(`user register successfully ${existingUser.id}`);
    return existingUser;
  })
 

 return {
    userId : user.id,
    email : user.email,
 }

}

const generateTokenPair = async(userId : string, email : string)=>{
    const [accessToken, refreshToken] = await Promise.all([
        generateAccessToken(userId,email),
        generateRefreshToken(userId,email),
    ]);

 return {
    accessToken,
    refreshToken
 }
}

const createSession = async(userId : string, refreshToken : string)=>{
const sessionLifetime = 30 * 24 * 60 * 60 * 1000;
const session = await prisma.session.create({
data : {
    userId,
    refreshTokenHash : hashToken(refreshToken),
    expireAt : new Date(Date.now() + sessionLifetime),
    absoluteExpireAt : new Date(Date.now() + sessionLifetime)
}
})
return session;
}