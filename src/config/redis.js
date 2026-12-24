import IORedis from "ioredis";

const redisUrl = process.env.REDIS_URI || process.env.REDIS_URL || "";

/**
 * Shared Redis connection factory for BullMQ queues and workers.
 * Uses maxRetriesPerRequest: null as required by BullMQ.
 * Uses lazyConnect: true so server.js does not crash if Redis is offline.
 */
export const createRedisConnection = () => {
  if (!redisUrl) {
    throw new Error("REDIS_URI is not set in environment variables");
  }

  const connection = new IORedis(redisUrl, {
    maxRetriesPerRequest: null,
    enableReadyCheck: false,
    lazyConnect: true,
    retryStrategy: (times) => Math.min(times * 1000, 10000),
  });

  connection.on("error", (err) => {
    console.error("Redis connection error:", err.message);
  });

  connection.on("ready", () => {
    console.log("Redis connected and ready for BullMQ");
  });

  return connection;
};

let sharedConnection = null;

export const getRedisConnection = () => {
  if (!sharedConnection) {
    sharedConnection = createRedisConnection();
  }
  return sharedConnection;
};

export const isRedisConfigured = () => Boolean(redisUrl);
