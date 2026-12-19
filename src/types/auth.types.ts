import { JWTPayload } from "jose";

interface AuthUser extends JWTPayload {
  userId: string
  email: string
}

declare global{
    namespace Express{
        interface Request {
            user? : AuthUser
        }
    }
}
export{}