import 'dotenv/config';
import http from 'http';
import { Server } from 'socket.io';
import app from './app.js';
import { connectRedis } from './utils/redis.js';
import { registerSocketHandlers } from './utils/checkboxHandler.js';

const PORT = process.env.PORT || 3000;

const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  cors: { origin: '*' } 
});

async function start() {
  await connectRedis();

  registerSocketHandlers(io);

  httpServer.listen(PORT, () => {
    console.log(` Server running on http://localhost:${PORT}`);
  });
}

start();