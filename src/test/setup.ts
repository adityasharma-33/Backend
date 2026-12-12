// Runs before any test module is imported.
// These values keep the tests independent from a real .env file and external services.
process.env.NODE_ENV = "test";
process.env.ACCESS_TOKEN_SECRET = "test-access-token-secret-with-enough-length";
process.env.REFRESH_TOKEN_SECRET = "test-refresh-token-secret-with-enough-length";
process.env.JWT_SECRET = "test-access-token-secret-with-enough-length";
process.env.GOOGLE_WEB_CLIENT_ID =
  "test-google-client-id.apps.googleusercontent.com";
process.env.DATABASE_URL = "postgresql://test:test@localhost:5432/test";
process.env.REDIS_URL = "redis://localhost:6379";
