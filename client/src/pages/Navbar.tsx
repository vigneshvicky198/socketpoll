import {
  Link,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } =
    useAuth();

  return (
    <div className="bg-slate-900 p-4 flex justify-between items-center">
      <Link
        to="/"
        className="text-2xl font-bold text-green-400"
      >
        Poll App
      </Link>

      <div className="flex gap-4 items-center">
        {user ? (
          <>
            <span>
              {user.name}
            </span>

            <Link
              to="/create"
              className="bg-green-500 px-4 py-2 rounded"
            >
              Create Poll
            </Link>

            <button
              onClick={logout}
              className="bg-red-500 px-4 py-2 rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Navbar;