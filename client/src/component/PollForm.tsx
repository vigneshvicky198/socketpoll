import { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

const PollForm = () => {
  const navigate = useNavigate();

  const [question, setQuestion] = useState("");

  const [allowMultiple, setAllowMultiple] = useState(false);

  const [anonymous, setAnonymous] = useState(true);

  const [options, setOptions] = useState([
    { text: "", image: "" },
    { text: "", image: "" },
  ]);

  const addOption = () => {
    if (options.length >= 10) return;

    setOptions([...options, { text: "", image: "" }]);
  };
  const updateOption = (
    index: number,
    field: string,
    value: string
  ) => {
    const updated = [...options];

    updated[index] = {
      ...updated[index],
      [field]: value,
    };

    setOptions(updated);
  };

  const createPoll = async () => {
    const res = await axios.post("/polls", {
      question,
      options,
      allowMultiple,
      anonymous,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    });

    navigate(`/poll/${res.data.poll._id}`);
  };

  return (
    <div className="max-w-3xl mx-auto bg-slate-800 p-8 rounded-2xl border border-slate-700 mt-10">
      <h1 className="text-3xl font-bold mb-8">
        Create Poll
      </h1>

      <input
        type="text"
        placeholder="Enter Poll Question"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 mb-5"
      />

      <div className="space-y-4">
        {options.map((option, index) => (
          <div key={index} className="space-y-2">
            <input
              type="text"
              placeholder={`Option ${index + 1}`}
              value={option.text}
              onChange={(e) =>
                updateOption(index, "text", e.target.value)
              }
              className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700"
            />
              <input
              type="text"
              placeholder="Image URL (Optional)"
              value={option.image}
              onChange={(e) =>
                updateOption(index, "image", e.target.value)
              }
              className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700"
            />
          </div>
        ))}
      </div>

      <button
        onClick={addOption}
        className="mt-5 bg-blue-500 px-5 py-3 rounded-xl font-bold"
      >
        Add Option
      </button>

      <div className="flex gap-5 mt-6">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={allowMultiple}
            onChange={(e) =>
              setAllowMultiple(e.target.checked)
            }
          />
          Multiple Choice
        </label>

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(e) => setAnonymous(e.target.checked)}
          />
          Anonymous Voting
        </label>
      </div>
            <button
        onClick={createPoll}
        className="mt-8 bg-green-500 text-black px-6 py-4 rounded-xl font-bold w-full"
      >
        Create Poll
      </button>
    </div>
  );
};

export default PollForm;