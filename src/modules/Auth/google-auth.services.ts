import { client } from './auth.utils'
import { AppError } from '../../utiles/AppError'
import env from '../../confing/env'

export const verifyGoogleToken = async (idToken: string) => {
    if (!idToken) {
        throw new AppError("Google ID token is required", 400);
    }

    let ticket;
    try {
        ticket = await client.verifyIdToken({
            idToken,
            audience: env.GOOGLE_WEB_CLIENT_ID
        });
    } catch {
        throw new AppError("Invalid Google token", 401);
    }

    const payload = ticket.getPayload();
    if (!payload?.email || !payload.sub || !payload.email_verified) {
        throw new AppError("Invalid Google account", 401);
    }
    return payload;
}