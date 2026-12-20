import redisClient from "../../confing/redis";
import { beforeEach } from "vitest";
import {mockDeep , mockReset} from "vitest-mock-extended";
export const redisMock = mockDeep< typeof redisClient>()

beforeEach(()=>{
  mockReset(redisClient)
})