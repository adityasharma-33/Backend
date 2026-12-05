
import { email, string } from 'zod';
import prisma from '../../confing/prisma';
import logger from '../../lib/logger';
import { verifyGoogleToken } from './google-auth.services'
import { TokenPayload } from 'google-auth-library';
import { generateAccessToken, generateRefreshToken,hashToken } from './auth.utils';


export const authenticationWithGoogle = async(idToken : string)=>{

const googleUser = await verifyGoogleToken(idToken);

const {userId,email}  = await findOrCreateUser(googleUser);
const tokens = await generateTokenPair(userId,email)
const session =await createSession(userId,tokens.refreshToken)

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
}
})
return session;
}