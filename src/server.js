import app from './app'
import logger from './lib/logger'
import prisma from './confing/prisma'
import redis from './confing/redis'
import env from './confing/env'


async function startServer() {
  try {
    // Database connection
    await prisma.$connect();
    logger.info("Database connected successfully")

    // Redis connection
    await redis.connect();
    logger.info("Redis connected successfully")

    // Start server
    const server = app.listen(env.PORT, () => {
        logger.info(`server running on port no : ${env.PORT}`)
    });

    // Graceful shutdown
    async function shutdown() {
        logger.info("Shutting down server...");
    
      server.close(async () => {
        await prisma.$disconnect();
        logger.info("Database disconnected successfully");

        if (redis.isOpen) {
          await redis.quit();
          logger.info("redis disconnectes successfully");
        }

        process.exit(0);
      });
    }

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);

  } catch (error) {
    logger.error(`Startup failed : ${error}`);

    await prisma.$disconnect().catch(() => {});
     logger.info("Database disconnected successfully");

    if (redis.isOpen) {
      await redis.quit().catch(() => {});
      logger.info("redis disconnectes successfully");
    }

    process.exit(1);
  }
}

startServer();