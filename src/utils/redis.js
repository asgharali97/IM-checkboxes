import { createClient } from 'redis';


export const redisClient = createClient({ url: process.env.REDIS_URL });

export const subscriber = createClient({ url: process.env.REDIS_URL });

export const publisher = createClient({ url: process.env.REDIS_URL });

export async function connectRedis() {
  await redisClient.connect();
  await subscriber.connect();
  await publisher.connect();
  console.log('✅ Redis connected (3 clients)');

  // Initialize bitmap if it doesn't exist yet
  // TOTAL = 1,000,000 checkboxes
  // We just make sure the key exists with 0s
  const exists = await redisClient.exists('checkboxes');
  if (!exists) {
    // Set bit at index 999999 → this forces Redis to allocate
    // all 125,000 bytes (1M bits), all defaulting to 0
    await redisClient.setBit('checkboxes', 999999, 0);
    console.log('✅ Checkbox bitmap initialized (1M bits)');
  }
}