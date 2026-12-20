import prisma from "../../confing/prisma";
import { beforeEach } from "vitest";
import {mockDeep , mockReset} from "vitest-mock-extended";
export const prismaMock = mockDeep< typeof prisma>()

beforeEach(()=>{
  mockReset(prismaMock)
})