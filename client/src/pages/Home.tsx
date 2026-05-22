import { useEffect, useState } from "react";
import axios from "../api/axios";
import  type{Poll}  from "../types/poll";
import PollCard from "../component/PollCard";

const Home = () => {
  const [polls, setPolls] = useState<Poll[]>([]);

  useEffect(() => {
    fetchPolls();
  }, []);

  const fetchPolls = async () => {
    const res = await axios.get("/polls");

    setPolls(res.data);
  };

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-10">
        Live Polls
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {polls.map((poll) => (
          <PollCard key={poll._id} poll={poll} />
        ))}
      </div>
    </div>
  );
};

export default Home;