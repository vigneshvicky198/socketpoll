import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "../api/axios";
import socket from "../socket/socket";
import type{ Poll } from "../types/poll";

interface VotePayload {
  optionIndexes: number[];
  userId: string;
}

const PollDetails = () => {
  const { id } = useParams();

  const [poll, setPoll] = useState<Poll | null>(null);

  const [selectedOptions, setSelectedOptions] = useState<number[]>([]);

  const [loading, setLoading] = useState(true);

  const [voting, setVoting] = useState(false);

  const [error, setError] = useState("");

  const userId =
    localStorage.getItem("poll-user-id") ||
    crypto.randomUUID();

  useEffect(() => {
    localStorage.setItem("poll-user-id", userId);

    fetchPoll();

    socket.emit("joinPoll", id);

    socket.on("voteUpdated", (updatedPoll: Poll) => {
      setPoll(updatedPoll);
    });

    return () => {
      socket.off("voteUpdated");
    };
  }, []);

  const fetchPoll = async () => {
    try {
      setLoading(true);

      const res = await axios.get("/polls");

      const foundPoll = res.data.find(
        (item: Poll) => item._id === id
      );

      setPoll(foundPoll);
    } catch (err) {
      setError("Failed to load poll");
    } finally {
      setLoading(false);
    }
  };

  const totalVotes = useMemo(() => {
    if (!poll) return 0;

    return poll.options.reduce(
      (acc, option) => acc + option.votes,
      0
    );
  }, [poll]);

  const expired = useMemo(() => {
    if (!poll) return false;

    return new Date() > new Date(poll.expiresAt);
  }, [poll]);

  const toggleOption = (index: number) => {
    if (!poll) return;

    if (poll.allowMultiple) {
      if (selectedOptions.includes(index)) {
        setSelectedOptions(
          selectedOptions.filter((item) => item !== index)
        );
      } else {
        setSelectedOptions([
          ...selectedOptions,
          index,
        ]);
      }
    } else {
      setSelectedOptions([index]);
    }
  };

  const submitVote = async () => {
    try {
      if (selectedOptions.length === 0) {
        return alert("Select at least one option");
      }

      setVoting(true);

      const payload: VotePayload = {
        optionIndexes: selectedOptions,
        userId,
      };

      const res = await axios.post(
        `/polls/${id}/vote`,
        payload
      );

      setPoll(res.data);

      socket.emit("vote", res.data);

      setSelectedOptions([]);
    } catch (err: any) {
      console.log(err);

      alert(
        err?.response?.data?.message ||
          "Vote submission failed"
      );
    } finally {
      setVoting(false);
    }
  };

  const retractVote = () => {
    setSelectedOptions([]);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-bold">
        Loading Poll...
      </div>
    );
  }

  if (error || !poll) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 text-2xl font-bold">
        {error || "Poll not found"}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-10">
      <div className="max-w-4xl mx-auto">
        {/* Poll Header */}

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-3">
                {poll.question}
              </h1>

              <div className="flex flex-wrap gap-3">
                <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm">
                  {poll.allowMultiple
                    ? "Multiple Choice"
                    : "Single Choice"}
                </span>

                <span className="bg-blue-500/20 text-blue-400 px-4 py-2 rounded-full text-sm">
                  {poll.anonymous
                    ? "Anonymous Voting"
                    : "Public Voting"}
                </span>

                <span
                  className={`px-4 py-2 rounded-full text-sm ${
                    expired
                      ? "bg-red-500/20 text-red-400"
                      : "bg-yellow-500/20 text-yellow-300"
                  }`}
                >
                  {expired
                    ? "Poll Expired"
                    : "Poll Active"}
                </span>
              </div>
            </div>

            <div className="bg-slate-800 px-6 py-4 rounded-2xl text-center">
              <h2 className="text-3xl font-bold text-green-400">
                {totalVotes}
              </h2>

              <p className="text-slate-400">
                Total Votes
              </p>
            </div>
          </div>
        </div>

        {/* Poll Options */}

        <div className="space-y-5">
          {poll.options.map((option, index) => {
            const percentage =
              totalVotes > 0
                ? (option.votes / totalVotes) * 100
                : 0;

            const selected =
              selectedOptions.includes(index);

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className={`relative overflow-hidden border rounded-3xl cursor-pointer transition-all duration-300 ${
                  selected
                    ? "border-green-500 bg-green-500/10"
                    : "border-slate-800 bg-slate-900 hover:border-slate-600"
                }`}
                onClick={() =>
                  !expired && toggleOption(index)
                }
              >
                {/* Progress Background */}

                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: `${percentage}%`,
                  }}
                  transition={{
                    duration: 0.6,
                  }}
                  className="absolute left-0 top-0 h-full bg-green-500/20"
                />

                <div className="relative z-10 p-6">
                  <div className="flex items-center justify-between gap-5">
                    <div className="flex items-center gap-5">
                      {/* Image */}

                      {option.image && (
                        <img
                          src={option.image}
                          alt={option.text}
                          className="w-20 h-20 rounded-2xl object-cover border border-slate-700"
                        />
                      )}

                      {/* Text */}

                      <div>
                        <h2 className="text-xl font-semibold">
                          {option.text}
                        </h2>

                        <p className="text-slate-400 mt-1">
                          {option.votes} votes
                        </p>
                      </div>
                    </div>

                    {/* Percentage */}

                    <div className="text-right">
                      <h2 className="text-2xl font-bold text-green-400">
                        {percentage.toFixed(1)}%
                      </h2>

                      {selected && (
                        <span className="text-sm text-green-400">
                          Selected
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Action Buttons */}

        {!expired && (
          <div className="flex gap-5 mt-10">
            <button
              onClick={submitVote}
              disabled={voting}
              className="flex-1 bg-green-500 hover:bg-green-600 text-black font-bold py-4 rounded-2xl transition-all duration-300 disabled:opacity-50"
            >
              {voting ? "Submitting..." : "Submit Vote"}
            </button>

            <button
              onClick={retractVote}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-4 rounded-2xl transition-all duration-300"
            >
              Retract Selection
            </button>
          </div>
        )}

        {/* Poll Expired */}

        {expired && (
          <div className="mt-10 bg-red-500/20 border border-red-500 text-red-400 p-5 rounded-2xl text-center font-bold text-lg">
            Voting is locked because this poll
            expired.
          </div>
        )}

        {/* Live Dashboard */}

        <div className="grid md:grid-cols-3 gap-5 mt-12">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
            <h2 className="text-slate-400 mb-2">
              Poll Type
            </h2>

            <p className="text-2xl font-bold">
              {poll.allowMultiple
                ? "Multiple"
                : "Single"}
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
            <h2 className="text-slate-400 mb-2">
              Voting Mode
            </h2>

            <p className="text-2xl font-bold">
              {poll.anonymous
                ? "Anonymous"
                : "Public"}
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
            <h2 className="text-slate-400 mb-2">
              Status
            </h2>

            <p
              className={`text-2xl font-bold ${
                expired
                  ? "text-red-400"
                  : "text-green-400"
              }`}
            >
              {expired ? "Closed" : "Active"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PollDetails;