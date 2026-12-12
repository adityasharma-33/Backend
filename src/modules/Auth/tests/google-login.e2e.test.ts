import { beforeEach, describe, expect, it, vi } from "vitest";
import request from "supertest";
import { createHash } from "node:crypto";
import { jwtVerify } from "jose";

/**
 * End-to-end test for POST /api/auth/login.
 *
 * The HTTP request really goes through the Express app, router, controller and
 * service layer. The external boundaries are replaced with test doubles:
 * - Google's token verification (needs real Google credentials otherwise)
 * - PostgreSQL / Prisma (no database is required to run the suite)
 * - Redis (not used by login, but imported by the auth router)
 */

const { verifyIdTokenMock, db, prismaMock } = vi.hoisted(() => {
  type UserRow = { id: string; name: string; email: string };
  type AccountRow = {
    id: string;
    userId: string;
    provider: string;
    provideAccountId: string;
  };
  type SessionRow = {
    id: string;
    userId: string;
    refreshTokenHash: string;
    expireAt: Date;
    absoluteExpireAt: Date;
  };

  const db = {
    users: [] as UserRow[],
    accounts: [] as AccountRow[],
    sessions: [] as SessionRow[],
  };

  let sequence = 0;
  const nextId = (prefix: string) => `${prefix}_${++sequence}`;

  const prisma: any = {};

  prisma.account = {
    findUnique: vi.fn(async ({ where }: any) => {
      const { provider, provideAccountId } =
        where.provider_provideAccountId;

      const account = db.accounts.find(
        (item) =>
          item.provider === provider &&
          item.provideAccountId === provideAccountId,
      );

      if (!account) {
        return null;
      }

      const user = db.users.find((item) => item.id === account.userId);
      return { ...account, user };
    }),
    create: vi.fn(async ({ data }: any) => {
      const account = { id: nextId("account"), ...data };
      db.accounts.push(account);
      return account;
    }),
  };

  prisma.user = {
    findUnique: vi.fn(
      async ({ where }: any) =>
        db.users.find((item) => item.email === where.email) ?? null,
    ),
    create: vi.fn(async ({ data }: any) => {
      const user = { id: nextId("user"), ...data };
      db.users.push(user);
      return user;
    }),
  };

  prisma.session = {
    create: vi.fn(async ({ data }: any) => {
      const session = { id: nextId("session"), ...data };
      db.sessions.push(session);
      return session;
    }),
  };

  prisma.$transaction = vi.fn(async (callback: (tx: any) => unknown) =>
    callback(prisma),
  );

  return { verifyIdTokenMock: vi.fn(), db, prismaMock: prisma };
});


// --------------------------------------------------------------------------------------

vi.mock("google-auth-library", () => ({
  OAuth2Client: class {
    constructor(_clientId?: string) {}
    verifyIdToken = verifyIdTokenMock;
  },
}));

vi.mock("../../../confing/prisma", () => ({
  default: prismaMock,
}));

vi.mock("../../../confing/redis", () => ({
  default: {
    isOpen: false,
    connect: vi.fn(),
    quit: vi.fn(),
    get: vi.fn(),
    set: vi.fn(),
    exists: vi.fn(async () => 0),
  },
}));

vi.mock("../../../lib/logger", () => ({
  default: {
    info: vi.fn(),
    error: vi.fn(),
    warn: vi.fn(),
    debug: vi.fn(),
  },
}));

import app from "../../../app";

const GOOGLE_PAYLOAD = {
  sub: "google-sub-123",
  email: "jane.doe@example.com",
  email_verified: true,
  name: "Jane Doe",
};

const mockGooglePayload = (
  payload: Record<string, unknown> = GOOGLE_PAYLOAD,
) => {
  verifyIdTokenMock.mockResolvedValue({
    getPayload: () => payload,
  });
};

const login = (body: Record<string, unknown> = { token: "google-id-token" }) =>
  request(app).post("/api/auth/login").send(body);

describe("POST /api/auth/login (Google)", () => {
  beforeEach(() => {
    db.users.length = 0;
    db.accounts.length = 0;
    db.sessions.length = 0;

    vi.clearAllMocks();
    mockGooglePayload();
  });

  it("registers a first-time Google user and returns tokens", async () => {
    const response = await login().expect(200);

    expect(response.body).toMatchObject({
      success: true,
      message: "Login successfully",
      data: {
        user: {
          email: GOOGLE_PAYLOAD.email,
        },
      },
    });

    expect(response.body.data.user.id).toEqual(expect.any(String));
    expect(response.body.data.accessToken).toEqual(expect.any(String));
    expect(response.body.data.refreshToken).toEqual(expect.any(String));

    // Both tokens must be fully signed strings, not unresolved promises.
    const accessToken = await jwtVerify(
      response.body.data.accessToken,
      new TextEncoder().encode(process.env.ACCESS_TOKEN_SECRET),
    );

    expect(accessToken.payload).toMatchObject({
      userId: response.body.data.user.id,
      email: GOOGLE_PAYLOAD.email,
    });

    expect(verifyIdTokenMock).toHaveBeenCalledWith({
      idToken: "google-id-token",
      audience: process.env.GOOGLE_WEB_CLIENT_ID,
    });

    // A user, a Google account and a session are persisted.
    expect(db.users).toHaveLength(1);
    expect(db.users[0]).toMatchObject({
      name: GOOGLE_PAYLOAD.name,
      email: GOOGLE_PAYLOAD.email,
    });

    expect(db.accounts).toHaveLength(1);
    expect(db.accounts[0]).toMatchObject({
      userId: response.body.data.user.id,
      provider: "google",
      provideAccountId: GOOGLE_PAYLOAD.sub,
    });

    expect(db.sessions).toHaveLength(1);
    expect(db.sessions[0]).toMatchObject({
      userId: response.body.data.user.id,
    });
    expect(db.sessions[0].refreshTokenHash).toBe(
      createHash("sha256")
        .update(response.body.data.refreshToken)
        .digest("hex"),
    );
    expect(db.sessions[0].expireAt).toBeInstanceOf(Date);
    expect(db.sessions[0].absoluteExpireAt).toBeInstanceOf(Date);
  });

  it("logs in an existing Google account without creating duplicates", async () => {
    const firstLogin = await login().expect(200);
    const secondLogin = await login().expect(200);

    expect(secondLogin.body.data.user.id).toBe(
      firstLogin.body.data.user.id,
    );

    // Two logins, but only one user and one Google account.
    expect(db.users).toHaveLength(1);
    expect(db.accounts).toHaveLength(1);
    expect(db.sessions).toHaveLength(2);
  });

  it("links a Google account to a user that already exists with the same email", async () => {
    db.users.push({
      id: "existing-user-id",
      name: "Jane Doe",
      email: GOOGLE_PAYLOAD.email,
    });

    const response = await login().expect(200);

    expect(response.body.data.user).toEqual({
      id: "existing-user-id",
      email: GOOGLE_PAYLOAD.email,
    });

    expect(db.users).toHaveLength(1);
    expect(db.accounts).toHaveLength(1);
    expect(db.accounts[0]).toMatchObject({
      userId: "existing-user-id",
      provider: "google",
      provideAccountId: GOOGLE_PAYLOAD.sub,
    });
  });

  it("rejects a Google token that cannot be verified", async () => {
    verifyIdTokenMock.mockRejectedValue(new Error("invalid signature"));

    const response = await login({ token: "tampered-token" }).expect(401);

    expect(response.body).toEqual({
      success: false,
      message: "Invalid Google token",
    });

    expect(db.users).toHaveLength(0);
    expect(db.accounts).toHaveLength(0);
    expect(db.sessions).toHaveLength(0);
  });

  it("rejects a Google account whose email is not verified", async () => {
    mockGooglePayload({
      ...GOOGLE_PAYLOAD,
      email_verified: false,
    });

    const response = await login().expect(401);

    expect(response.body).toEqual({
      success: false,
      message: "Invalid Google account",
    });

    expect(db.users).toHaveLength(0);
  });

  it("rejects a request without a Google ID token", async () => {
    const response = await login({}).expect(400);

    expect(response.body).toEqual({
      success: false,
      message: "Google ID token is required",
    });

    expect(verifyIdTokenMock).not.toHaveBeenCalled();
    expect(db.users).toHaveLength(0);
  });
});
