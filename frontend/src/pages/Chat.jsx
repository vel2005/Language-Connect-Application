import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

import {
  connectSocket,
  sendMessage,
} from "../socket/websocket";

import { getMessages } from "../services/messageService";
import { getProfile } from "../services/userService";

function Chat() {

  const { friendUsername } = useParams();

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [currentUser, setCurrentUser] = useState(null);

  const messagesEndRef = useRef(null);
  const friendUsernameRef = useRef(friendUsername);

  useEffect(() => {
    friendUsernameRef.current = friendUsername;
  }, [friendUsername]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const user = await getProfile();
        setCurrentUser(user);
      } catch (error) {
        console.error(error);
      }
    };

    loadUser();
  }, []);

  useEffect(() => {
    if (!currentUser) return;

    connectSocket(
      currentUser.username,
      (message) => {
        const activeFriend = friendUsernameRef.current;
        const msgSender = message.sender || message.senderEmail;
        const msgReceiver = message.receiver || message.receiverEmail;

        if (
          (msgSender === activeFriend && msgReceiver === currentUser.username) ||
          (msgSender === currentUser.username && msgReceiver === activeFriend)
        ) {
          setMessages((prev) => [
            ...prev,
            message,
          ]);
        }
      }
    );
  }, [currentUser]);

  useEffect(() => {
    const loadMessages = async () => {
      if (!currentUser || !friendUsername) return;

      try {
        const data = await getMessages(
          currentUser.username,
          friendUsername
        );

        setMessages(data);
      } catch (error) {
        console.error(error);
      }
    };

    loadMessages();
  }, [friendUsername, currentUser]);

  const handleSend = () => {
    if (!currentUser) return;
    if (!text.trim()) return;

    sendMessage({
      sender: currentUser.username,
      receiver: friendUsername,
      content: text,
      timestamp: new Date().toISOString(),
    });

    setText("");
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="h-[80vh] flex items-center justify-center">
          <h2>Loading Chat...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-black flex flex-col">
      <Navbar />

      <div className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-8 flex flex-col">
        <div className="bg-white border border-gray-200 rounded-t-2xl p-4 flex justify-between items-center shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center">
              {friendUsername?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-xl font-bold text-black">
                {friendUsername}
              </h1>
              <p className="text-xs text-green-600 font-bold">● Connected via STOMP WebSocket</p>
            </div>
          </div>
        </div>

        <div
          className="bg-white border-x border-b border-gray-200 p-4 overflow-y-auto flex-1 flex flex-col gap-3 min-h-[400px] max-h-[500px]"
        >
          {messages.length === 0 ? (
            <div className="m-auto text-gray-600 text-center">
              <p className="text-lg font-bold text-black">No messages yet</p>
              <p className="text-xs font-medium">Say hello to start the conversation!</p>
            </div>
          ) : (
            messages.map((msg, index) => {
              const isMe = (msg.sender || msg.senderEmail) === currentUser.username;
              return (
                <div
                  key={index}
                  className={`flex flex-col max-w-[70%] ${isMe ? "ml-auto items-end" : "mr-auto items-start"}`}
                >
                  <span className="text-[10px] text-black font-bold mb-1 px-1">
                    {msg.sender || msg.senderEmail}
                  </span>
                  <div
                    className={`p-3.5 rounded-2xl shadow-sm font-medium ${
                      isMe
                        ? "bg-purple-600 text-white rounded-tr-none"
                        : "bg-gray-100 text-black border border-gray-300 rounded-tl-none"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="bg-white border-x border-b border-gray-200 rounded-b-2xl p-3 flex gap-2">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type a message..."
            className="border border-gray-300 p-3 flex-1 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 bg-white text-black placeholder-gray-500 font-medium"
          />

          <button
            onClick={handleSend}
            className="bg-purple-600 hover:bg-purple-700 active:scale-95 text-white font-bold px-6 py-2 rounded-xl shadow transition-all duration-200 cursor-pointer"
          >
            Send
          </button>
        </div>

      </div>
    </div>
  );
}

export default Chat;