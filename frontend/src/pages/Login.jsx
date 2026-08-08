import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:8080/api/auth/login",
        {
          email,
          password
        }
      );

      login(response.data.token);
      navigate("/dashboard");

    } catch (err) {
      console.error(err);
      setError("Invalid Email or Password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-indigo-100 to-pink-100 p-4">

      <form
        onSubmit={handleLogin}
        className="bg-white/95 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-full max-w-md flex flex-col gap-4 border border-gray-200"
      >

        <h1 className="text-3xl font-extrabold text-black text-center">
          Welcome Back
        </h1>

        <p className="text-gray-700 text-center text-sm mb-2 font-medium">
          Log in to access your language dashboard
        </p>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-800 px-4 py-2 rounded-lg text-sm text-center font-semibold">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-bold text-black mb-1">Email Address</label>
          <input
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 p-3 rounded-lg w-full text-black placeholder-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600 font-medium"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-black mb-1">Password</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 p-3 rounded-lg w-full text-black placeholder-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600 font-medium"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-bold py-3 rounded-lg transition-all duration-200 cursor-pointer shadow-md hover:shadow-lg mt-2 disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center text-sm text-black mt-4 font-medium">
          Don't have an account?{" "}
          <Link to="/register" className="text-indigo-700 font-bold hover:underline">
            Register now
          </Link>
        </p>

      </form>

    </div>
  );
}

export default Login;