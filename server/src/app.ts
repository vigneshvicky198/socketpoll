import express from "express";
import cors from "cors";

import pollRoutes from "./routes/pollRoutes";
import authRoutes from "./routes/authMiddleware";

const app = express();

app.use(cors());

app.use(express.json());

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/polls",
  pollRoutes
);

export default app;