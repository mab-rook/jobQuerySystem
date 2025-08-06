const { Redis } = require('ioredis');

const connection = new Redis({
  host: process.env.REDIS_HOST || '127.0.0.1',
  port: process.env.REDIS_PORT || 6379,
  username: process.env.REDIS_USER || undefined,
  password: process.env.REDIS_PASS || undefined,
  maxRetriesPerRequest: null,
  enableReadyCheck: false 
});

module.exports = connection;
