import mongoose from "mongoose";

const optionSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
  },

  image: {
    type: String,
    default: "",
  },

  votes: {
    type: Number,
    default: 0,
  },
});

const pollSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
    },

    options: [optionSchema],

    allowMultiple: {
      type: Boolean,
      default: false,
    },

    anonymous: {
      type: Boolean,
      default: true,
    },

    expiresAt: {
      type: Date,
      required: true,
    },

    voters: [
      {
        userId: String,

        selectedOptions: [Number],
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Poll = mongoose.model(
  "Poll",
  pollSchema
);

export default Poll;