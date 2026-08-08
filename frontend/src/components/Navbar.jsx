import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white/90 backdrop-blur-xl border-b border-gray-200 text-black sticky top-0 z-50 shadow-md">

      <Link to="/" className="text-2xl font-bold text-black hover:opacity-90 transition-opacity flex items-center gap-3">
        <span className="bg-purple-600 text-white rounded-xl px-2.5 py-1 text-xl font-black shadow-md">
          LC
        </span>
        <span className="text-black font-extrabold tracking-tight">
          LanguageConnect
        </span>
      </Link>

      <div className="flex items-center gap-6 text-sm font-semibold">

        {user ? (
          <>
            <Link to="/dashboard" className="text-black hover:text-purple-600 transition-colors">
              Dashboard
            </Link>
            <Link to="/search" className="text-black hover:text-purple-600 transition-colors">
              Find Partners
            </Link>
            <Link to="/friends" className="text-black hover:text-purple-600 transition-colors">
              Friends
            </Link>
            <Link to="/friend-requests" className="text-black hover:text-purple-600 transition-colors">
              Requests
            </Link>
            <Link to="/translate" className="text-black hover:text-purple-600 transition-colors">
              Translate
            </Link>
            <Link to="/ai" className="text-black hover:text-purple-600 transition-colors">
              AI Tutor
            </Link>
            <Link to="/video" className="text-black hover:text-purple-600 transition-colors">
              Video Call
            </Link>
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 active:scale-95 text-white font-bold transition-all duration-200 cursor-pointer shadow"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="px-5 py-2 rounded-xl bg-purple-600 text-white font-bold hover:bg-purple-700 active:scale-95 transition-all duration-200 shadow cursor-pointer"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="px-5 py-2 rounded-xl border border-purple-600 text-purple-700 font-bold hover:bg-purple-50 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Register
            </Link>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;