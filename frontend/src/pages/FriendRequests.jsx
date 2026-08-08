import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import {
  getFriendRequests,
  acceptRequest,
  rejectRequest
} from "../services/userService";

function FriendRequests() {

  const [requests, setRequests] = useState([]);

  const loadRequests = async () => {
    try {
      const data = await getFriendRequests();
      setRequests(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleAccept = async (id) => {
    try {
      await acceptRequest(id);
      loadRequests();
    } catch (error) {
      console.error(error);
    }
  };

  const handleReject = async (id) => {
    try {
      await rejectRequest(id);
      loadRequests();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-black">
      <Navbar />

      <div className="max-w-4xl mx-auto p-6 md:p-10">

        <h1 className="text-3xl font-bold mb-6 text-black">
          Pending Friend Requests
        </h1>

        {requests.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-gray-200 text-center text-black">
            <p className="text-lg font-medium text-black">No pending friend requests.</p>
          </div>
        ) : (
          requests.map((request) => (
            <div
              key={request.id}
              className="bg-white border border-gray-200 p-5 rounded-2xl mb-4 flex justify-between items-center shadow-sm text-black"
            >
              <div>
                <p className="text-lg font-bold text-black">
                  {request.sender?.name || request.sender?.username}
                </p>
                <p className="text-sm text-gray-700 font-medium">
                  @{request.sender?.username} • Native: {request.sender?.nativeLanguage || "N/A"}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleAccept(request.id)}
                  className="bg-green-600 hover:bg-green-700 active:scale-95 text-white font-bold px-5 py-2 rounded-xl transition-all cursor-pointer shadow"
                >
                  Accept
                </button>

                <button
                  onClick={() => handleReject(request.id)}
                  className="bg-red-600 hover:bg-red-700 active:scale-95 text-white font-bold px-5 py-2 rounded-xl transition-all cursor-pointer shadow"
                >
                  Reject
                </button>
              </div>

            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default FriendRequests;