import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client";
import env from "./env";

const adapter = new PrismaPg({ connectionString: env.DATABASE_URL as string });

const prisma = new PrismaClient({ adapter });

export default prisma;
