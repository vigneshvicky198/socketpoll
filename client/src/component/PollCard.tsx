import { Link } from "react-router-dom";
import type{ Poll } from "../types/poll";

interface Props {
  poll: Poll;
}

const PollCard = ({ poll }: Props) => {
  return (
    <Link
      to={`/poll/${poll._id}`}
      className="bg-slate-800 p-5 rounded-xl border border-slate-700 hover:border-green-400 transition block"
    >
      <h2 className="text-xl font-bold mb-3">{poll.question}</h2>

      <div className="flex gap-3 flex-wrap">
        {poll.options.map((option, index) => (
          <div
            key={index}
            className="bg-slate-700 px-3 py-1 rounded-full text-sm"
          >
            {option.text}
          </div>
        ))}
      </div>
    </Link>
  );
};

export default PollCard;