import {
  Request,
  Response,
} from "express";

import Poll from "../models/Poll";

import {
  AuthRequest,
} from "../middleware/authMiddleware";

export const createPoll = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const poll = await Poll.create(
      req.body
    );

    res.status(201).json(poll);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create poll",
    });
  }
};

export const getPolls = async (
  req: Request,
  res: Response
) => {
  try {
    const polls = await Poll.find();

    res.json(polls);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch polls",
    });
  }
};

export const getSinglePoll =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const poll =
        await Poll.findById(
          req.params.id
        );

      if (!poll) {
        return res.status(404).json({
          message: "Poll not found",
        });
      }

      res.json(poll);
    } catch (error) {
      res.status(500).json({
        message:
          "Failed to fetch poll",
      });
    }
  };

export const votePoll = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { pollId } = req.params;

    const { optionIndexes } =
      req.body;

    const userId = req.user.id;

    const poll: any =
      await Poll.findById(pollId);

    if (!poll) {
      return res.status(404).json({
        message: "Poll not found",
      });
    }

    optionIndexes.forEach(
      (index: number) => {
        poll.options[index].votes += 1;
      }
    );

    poll.voters.push(userId);

    await poll.save();

    res.json(poll);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Voting failed",
    });
  }
};