import { motion } from "framer-motion";

interface Props {
  text: string;
  votes: number;
  percentage: number;
  onVote: () => void;
}

const PollOption = ({
  text,
  votes,
  percentage,
  onVote,
}: Props) => {
  return (
    <button
      onClick={onVote}
      className="relative overflow-hidden w-full border border-slate-700 bg-slate-800 rounded-xl p-5 text-left"
    >
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 0.5 }}
        className="absolute top-0 left-0 h-full bg-green-500/20"
      />

      <div className="relative z-10 flex justify-between">
        <span>{text}</span>

        <span>
          {votes} votes ({percentage.toFixed(1)}%)
        </span>
      </div>
    </button>
  );
};

export default PollOption;