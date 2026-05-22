import express from "express";

import {
  createPoll,
  getPolls,
  getSinglePoll,
  votePoll,
} from "../controllers/pollController";

import authMiddleware from "../middleware/authMiddleware";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  createPoll
);

router.get(
  "/",
  getPolls
);

router.get(
  "/:id",
  getSinglePoll
);

router.post(
  "/:pollId/vote",
  authMiddleware,
  votePoll
);

export default router;