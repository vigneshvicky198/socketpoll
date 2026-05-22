import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="bg-slate-900 border-b border-slate-700 px-8 py-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-green-400">
        Poll System
      </Link>

      <div className="flex gap-5">
        <Link to="/" className="hover:text-green-400">
          Home
        </Link>

        <Link to="/create" className="hover:text-green-400">
          Create Poll
        </Link>
      </div>
    </div>
  );
};

export default Navbar;