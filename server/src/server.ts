import http from "http";
import dotenv from "dotenv";
import { Server } from "socket.io";

import app from "./app";
import connectDB from "./config/db";
import { initializeSocket } from "./sockets/pollSocket";

dotenv.config();

connectDB();

const PORT =
  process.env.PORT || 5000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

initializeSocket(io);

server.listen(PORT, () => {
  console.log(
    `Server Running On Port ${PORT}`
  );
});