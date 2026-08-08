import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import axios from "axios";

function Register() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nativeLanguage, setNativeLanguage] = useState("English");
  const [learningLanguage, setLearningLanguage] = useState("Spanish");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!username || !email || !password) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);

    try {
      await axios.post("http://localhost:8080/api/auth/register", {
        name: name || username,
        username,
        email,
        password,
        nativeLanguage,
        learningLanguage
      });

      // Auto login after registration
      const loginResponse = await axios.post("http://localhost:8080/api/auth/login", {
        email,
        password
      });

      login(loginResponse.data.token);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-purple-100 via-indigo-100 to-pink-100 p-4">
      <form onSubmit={handleRegister} className="bg-white/95 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-full max-w-md border border-gray-200">
        <h1 className="text-3xl font-extrabold mb-2 text-black text-center">Create Account</h1>
        <p className="text-gray-700 mb-6 text-center text-sm font-medium">Join LanguageConnect and start learning today!</p>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-800 px-4 py-2 rounded-lg mb-4 text-sm font-semibold">
            {error}
          </div>
        )}

        <div className="space-y-4 text-black">
          <div>
            <label className="block text-xs font-bold text-black mb-1">Full Name (Optional)</label>
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-gray-300 p-3 rounded-lg w-full text-black placeholder-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-purple-600 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-black mb-1">Username *</label>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="border border-gray-300 p-3 rounded-lg w-full text-black placeholder-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-purple-600 font-medium"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-black mb-1">Email *</label>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-300 p-3 rounded-lg w-full text-black placeholder-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-purple-600 font-medium"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-black mb-1">Password *</label>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-300 p-3 rounded-lg w-full text-black placeholder-gray-500 bg-white focus:outline-none focus:ring-2 focus:ring-purple-600 font-medium"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-black mb-1">Native Language</label>
              <select
                value={nativeLanguage}
                onChange={(e) => setNativeLanguage(e.target.value)}
                className="border border-gray-300 p-2.5 rounded-lg w-full text-black bg-white focus:outline-none focus:ring-2 focus:ring-purple-600 text-sm font-medium"
              >
                <option value="English">English</option>
                <option value="Tamil">Tamil</option>
                <option value="Hindi">Hindi</option>
                <option value="French">French</option>
                <option value="Spanish">Spanish</option>
                <option value="German">German</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-black mb-1">Learning Language</label>
              <select
                value={learningLanguage}
                onChange={(e) => setLearningLanguage(e.target.value)}
                className="border border-gray-300 p-2.5 rounded-lg w-full text-black bg-white focus:outline-none focus:ring-2 focus:ring-purple-600 text-sm font-medium"
              >
                <option value="Spanish">Spanish</option>
                <option value="English">English</option>
                <option value="Tamil">Tamil</option>
                <option value="Hindi">Hindi</option>
                <option value="French">French</option>
                <option value="German">German</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 active:scale-95 text-white font-bold w-full py-3 rounded-lg transition-all duration-200 cursor-pointer shadow-md hover:shadow-lg disabled:opacity-50 mt-2"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-black font-medium">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-700 font-bold hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;