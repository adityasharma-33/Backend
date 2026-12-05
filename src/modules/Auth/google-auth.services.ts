import {client} from './auth.utils'
export const verifyGoogleToken = async(idToken : string)=>{
    const ticket = await client.verifyIdToken({idToken,
        audience : process.env.GOOGLE_WEB_CLIENT_ID
    })
    const payload = ticket.getPayload();
    if(!payload?.email || !payload.sub || !payload.email_verified){
        throw new Error("Invalid Google account");
    }
    return payload;
}