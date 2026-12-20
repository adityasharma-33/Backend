import { prismaMock } from "./mock/prisma.mock";
import { redisMock} from "./mock/redis.mock";
import {vi} from 'vitest'
process.env.NODE_ENV = "test";
process.env.ACCESS_TOKEN_SECRET = "test-access-token-secret-with-enough-length";
process.env.REFRESH_TOKEN_SECRET = "test-refresh-token-secret-with-enough-length";
process.env.JWT_SECRET = "test-access-token-secret-with-enough-length";
process.env.GOOGLE_WEB_CLIENT_ID =
  "test-google-client-id.apps.googleusercontent.com";
process.env.DATABASE_URL = "postgresql://test:test@localhost:5432/test";
process.env.REDIS_URL = "redis://localhost:6379";



vi.mock("../config/prisma",()=>({
  prisma : prismaMock,
  default : prismaMock
}))

vi.mock("../config/redis",()=>({
  redis : redisMock,
  default : redisMock,
}))

