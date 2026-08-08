import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getFriends } from "../services/userService";

function Friends() {

  const [friends, setFriends] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {

    const loadFriends = async () => {
      try {
        const data = await getFriends();
        setFriends(data);
      } catch (error) {
        console.error(error);
      }
    };

    loadFriends();

  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-black">
      <Navbar />

      <div className="max-w-4xl mx-auto p-6 md:p-10">

        <h1 className="text-3xl font-bold mb-6 text-black">
          My Friends & Language Partners
        </h1>

        {friends.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-gray-200 text-center text-black">
            <p className="text-lg font-medium text-black">No friends added yet.</p>
            <button
              onClick={() => navigate("/search")}
              className="mt-4 bg-purple-600 hover:bg-purple-700 text-white font-bold px-6 py-2.5 rounded-xl shadow cursor-pointer transition-all"
            >
              Search & Add Partners
            </button>
          </div>
        ) : (
          friends.map((friend, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 p-5 rounded-2xl mb-4 flex justify-between items-center shadow-sm hover:shadow-md transition-shadow text-black"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-800 font-bold flex items-center justify-center text-lg">
                  {friend.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-black text-lg">
                    {friend}
                  </h3>
                  <p className="text-xs text-gray-700 font-medium">Language Partner</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => navigate(`/chat/${friend}`)}
                  className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow"
                >
                  Chat
                </button>
                <button
                  onClick={() => navigate(`/video`)}
                  className="bg-green-600 hover:bg-green-700 active:scale-95 text-white font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow"
                >
                  Video
                </button>
              </div>
            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default Friends;