import { useState } from "react";
import Navbar from "../components/Navbar";
import { searchUsers, sendFriendRequest } from "../services/userService";

function SearchUsers() {

  const [keyword, setKeyword] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const data = await searchUsers(keyword);
      setUsers(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddFriend = async (userId) => {
    try {
      const res = await sendFriendRequest(userId);
      const msg = typeof res === "string" ? res : (res?.message || "Friend request processed");
      alert(msg);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || error.response?.data || "Failed to send request");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-black">
      <Navbar />

      <div className="max-w-4xl mx-auto p-6 md:p-10">

        <h1 className="text-3xl font-bold mb-6 text-black">
          Find Language Exchange Partners
        </h1>

        <div className="flex gap-3 mb-8">
          <input
            type="text"
            placeholder="Search by username, name, or language..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="border border-gray-300 p-3 rounded-xl flex-1 focus:outline-none focus:ring-2 focus:ring-purple-600 shadow-sm bg-white text-black placeholder-gray-500 font-medium"
          />

          <button
            onClick={handleSearch}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 active:scale-95 text-white font-bold px-6 py-3 rounded-xl shadow transition-all duration-200 cursor-pointer disabled:opacity-50"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>

        {users.length === 0 ? (
          <p className="text-gray-700 font-medium text-center py-10">Type a keyword above to find members.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {users.map((user) => (
              <div
                key={user.id}
                className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between text-black"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-800 font-bold flex items-center justify-center">
                      {(user.name || user.username).charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="font-bold text-black text-lg">{user.name || user.username}</h3>
                      <p className="text-xs text-gray-700 font-medium">@{user.username}</p>
                    </div>
                  </div>

                  <div className="space-y-1 text-sm text-black mb-4">
                    <p><strong className="text-black">Native:</strong> {user.nativeLanguage || "N/A"}</p>
                    <p><strong className="text-black">Learning:</strong> {user.learningLanguage || "N/A"}</p>
                  </div>
                </div>

                <button
                  onClick={() => handleAddFriend(user.id)}
                  className="bg-green-600 hover:bg-green-700 active:scale-95 text-white font-bold py-2 rounded-xl transition-all cursor-pointer shadow text-sm w-full"
                >
                  + Add Friend
                </button>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default SearchUsers;