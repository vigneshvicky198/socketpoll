interface Props {
  totalVotes: number;
}

const LiveResults = ({ totalVotes }: Props) => {
  return (
    <div className="bg-green-500 text-black font-bold px-5 py-3 rounded-xl mb-5 text-center">
      Live Votes: {totalVotes}
    </div>
  );
};

export default LiveResults; 