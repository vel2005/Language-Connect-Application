import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  getProfile,
  updateProfile
} from "../services/userService";

function Dashboard() {

  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    nativeLanguage: "",
    learningLanguage: "",
    bio: ""
  });

  const loadProfile = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getProfile();
      setUser(data);

      setFormData({
        name: data.name || "",
        nativeLanguage: data.nativeLanguage || "",
        learningLanguage: data.learningLanguage || "",
        bio: data.bio || ""
      });
    } catch (err) {
      console.error("Dashboard error:", err);
      setError("Failed to load profile details. Please try logging in again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = async () => {
    try {
      const updatedUser = await updateProfile(formData);
      setUser(updatedUser);
      setEditing(false);
      alert("Profile Updated Successfully!");
    } catch (error) {
      console.error(error);
      alert("Update Failed");
    }
  };

  const handleReLogin = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="h-[80vh] flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <h2 className="text-xl font-semibold text-gray-700">Loading Dashboard...</h2>
          </div>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="min-h-screen bg-gray-50 text-black">
        <Navbar />
        <div className="h-[80vh] flex items-center justify-center p-4">
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-md text-center max-w-md w-full">
            <div className="text-4xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold mb-2 text-black">Unable to Load Dashboard</h2>
            <p className="text-gray-600 text-sm mb-6">{error || "User session could not be retrieved."}</p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={loadProfile}
                className="bg-gray-200 hover:bg-gray-300 text-black font-bold px-5 py-2.5 rounded-xl cursor-pointer transition-all"
              >
                Try Again
              </button>
              <button
                onClick={handleReLogin}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-5 py-2.5 rounded-xl cursor-pointer transition-all shadow"
              >
                Login Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-black">
      <Navbar />

      <div className="max-w-7xl mx-auto p-6 md:p-10">

        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900">
              Welcome back, {user.name || user.username}! 👋
            </h1>
            <p className="text-gray-600 mt-1 text-base">
              Track your language learning progress and connect with partners.
            </p>
          </div>
        </div>

        {/* Quick Action Navigation Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <Link
            to="/search"
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md hover:border-purple-400 transition-all group cursor-pointer"
          >
            <div className="text-4xl mb-3">🔍</div>
            <h3 className="font-bold text-xl text-gray-900 group-hover:text-purple-600 transition-colors">
              Find Partners
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Search users learning or native in your target language.
            </p>
          </Link>

          <Link
            to="/friends"
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md hover:border-purple-400 transition-all group cursor-pointer"
          >
            <div className="text-4xl mb-3">💬</div>
            <h3 className="font-bold text-xl text-gray-900 group-hover:text-purple-600 transition-colors">
              Real-Time Chat
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Message your friends and practice conversations live.
            </p>
          </Link>

          <Link
            to="/ai"
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md hover:border-purple-400 transition-all group cursor-pointer"
          >
            <div className="text-4xl mb-3">🤖</div>
            <h3 className="font-bold text-xl text-gray-900 group-hover:text-purple-600 transition-colors">
              AI Grammar Tutor
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Get instant grammar corrections and sentence feedback.
            </p>
          </Link>

          <Link
            to="/video"
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md hover:border-purple-400 transition-all group cursor-pointer"
          >
            <div className="text-4xl mb-3">📹</div>
            <h3 className="font-bold text-xl text-gray-900 group-hover:text-purple-600 transition-colors">
              Video Calling
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Practice speaking through WebRTC live video calls.
            </p>
          </Link>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8 max-w-2xl text-black">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span>👤</span> My Profile Information
          </h2>

          {editing ? (
            <div className="space-y-4 text-black">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1">Full Name</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="border border-gray-300 p-3 rounded-xl w-full text-black bg-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  placeholder="Name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1">Native Language</label>
                <input
                  name="nativeLanguage"
                  value={formData.nativeLanguage}
                  onChange={handleChange}
                  className="border border-gray-300 p-3 rounded-xl w-full text-black bg-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  placeholder="Native Language"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1">Learning Language</label>
                <input
                  name="learningLanguage"
                  value={formData.learningLanguage}
                  onChange={handleChange}
                  className="border border-gray-300 p-3 rounded-xl w-full text-black bg-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  placeholder="Learning Language"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-1">Bio</label>
                <textarea
                  name="bio"
                  rows="3"
                  value={formData.bio}
                  onChange={handleChange}
                  className="border border-gray-300 p-3 rounded-xl w-full text-black bg-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  placeholder="Tell others about your language goals..."
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSave}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-2.5 rounded-xl shadow cursor-pointer transition-all"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setEditing(false)}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-6 py-2.5 rounded-xl transition-all cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4 text-black">
              <div className="grid grid-cols-2 gap-4 border-b border-gray-100 pb-3">
                <span className="text-gray-600 font-medium">Name:</span>
                <span className="font-semibold text-gray-900">{user.name || "N/A"}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 border-b border-gray-100 pb-3">
                <span className="text-gray-600 font-medium">Username:</span>
                <span className="font-semibold text-gray-900">@{user.username}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 border-b border-gray-100 pb-3">
                <span className="text-gray-600 font-medium">Email:</span>
                <span className="font-semibold text-gray-900">{user.email}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 border-b border-gray-100 pb-3">
                <span className="text-gray-600 font-medium">Native Language:</span>
                <span className="font-semibold text-purple-700">{user.nativeLanguage || "Not specified"}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 border-b border-gray-100 pb-3">
                <span className="text-gray-600 font-medium">Learning Language:</span>
                <span className="font-semibold text-indigo-700">{user.learningLanguage || "Not specified"}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 pb-3">
                <span className="text-gray-600 font-medium">Bio:</span>
                <span className="text-gray-900">{user.bio || "No bio added yet."}</span>
              </div>

              <button
                onClick={() => setEditing(true)}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-6 py-2.5 rounded-xl shadow transition-all cursor-pointer mt-4"
              >
                Edit Profile
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;