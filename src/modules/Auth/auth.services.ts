
import { email, string } from 'zod';
import prisma from '../../confing/prisma';
import logger from '../../lib/logger';
import { verifyGoogleToken } from './google-auth.services'
import { TokenPayload } from 'google-auth-library';
import { generateAccessToken, generateRefreshToken,hashToken, verifyRefreshToken } from './auth.utils';
import { NextFunction } from 'express';
import redisClient from '../../confing/redis';



// -----------------------------main sevices--------------------------------------------------------- 

export const authenticationWithGoogle = async(idToken : string)=>{

const googleUser = await verifyGoogleToken(idToken);

const {userId,email}  = await findOrCreateUser(googleUser);
const tokens = await generateTokenPair(userId,email)
const session =await createSession(userId,await(tokens.refreshToken))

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
      const existingAccount = await prisma.account.findUnique({
    where: {
      provider_providerAccountId: {
        provider: "google",
        providerAccountId: googleUser.sub,
      },
    },
    include: {
      user: true,
    },
  });

  const result = await prisma.$transaction(async (tx)=>{
    let user ;
    if(existingAccount){
        user = existingAccount.user;
    }
    else{
        user = await tx.user.findUnique({
            where : {
                email : googleUser.email
            }
        })
        if(!user){
            user = await tx.user.create({
                data : {
                    name : googleUser.name,
                    email : googleUser.email
                }
            })
            await tx.account.create({
            data : {
                userId : user.id,
                provider : "google",
                providerAccountId : googleUser.sub
            },
        });

        }
        logger.info(`user register successfully ${user.id}`);
    }


    // const accessToken = generateAccessToken(user.id,user.email);
    // const refreshToken  = generateRefreshToken(user.id,user.email);
    //     const session = await tx.session.create({
    //   data: {
    //     userId: user.id,
    //     refreshTokenHash: hashToken(refreshToken),
    //     expireAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    //   },
    // });
    // return {user,accessToken,refreshToken,sessionid : session.id};

  })
 

 return {
    userId : result.user.id,
    email : result.user.email,
 }

}

const generateTokenPair = async(userId : string, email : string)=>{
const accessToken = generateAccessToken(userId,email);
    const refreshToken  = generateRefreshToken(userId,email);
 const tokens = {
    accessToken,
    refreshToken
 }
 return tokens
}

const createSession = async(userId : string, refreshToken : string)=>{
const session = await prisma.session.create({
data : {
    userId,
    refreshToken : hashToken(refreshToken),
    // expireAt : 
    absoluteExpireAt : '30d'
    
}
})
return session;
}