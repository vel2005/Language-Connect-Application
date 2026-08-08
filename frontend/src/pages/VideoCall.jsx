import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import {
  connectSocket,
  sendVideoSignal
} from "../socket/websocket";
import { getProfile } from "../services/userService";

function VideoCall() {

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);

  const peerConnectionRef = useRef(null);

  const [currentUser, setCurrentUser] =
    useState(null);

  const [friendUsername, setFriendUsername] =
    useState("");

  const friendUsernameRef = useRef(friendUsername);

  useEffect(() => {
    friendUsernameRef.current = friendUsername;
  }, [friendUsername]);

  useEffect(() => {

    const loadUser = async () => {

      try {

        const user =
          await getProfile();

        setCurrentUser(user);

      } catch (error) {

        console.error(error);

      }

    };

    loadUser();

  }, []);

  useEffect(() => {

    if (!currentUser) return;

    console.log(
      "Current User:",
      currentUser.username
    );

    connectSocket(
      currentUser.username,
      async (signal) => {

        console.log(
          "Received Signal:",
          signal
        );

        if (
          !signal ||
          signal.sender === currentUser.username ||
          signal.receiver !== currentUser.username
        ) {
          return;
        }

        const peerConnection =
          peerConnectionRef.current;

        if (!peerConnection) {
          console.log(
            "PeerConnection not ready"
          );
          return;
        }

        try {

          // OFFER

          if (
            signal.type === "offer"
          ) {

            console.log(
              "Offer Received from",
              signal.sender
            );

            setFriendUsername(signal.sender);
            friendUsernameRef.current = signal.sender;

            await peerConnection
              .setRemoteDescription(
                new RTCSessionDescription(
                  signal.data
                )
              );

            const answer =
              await peerConnection
                .createAnswer();

            await peerConnection
              .setLocalDescription(
                answer
              );

            sendVideoSignal({

              sender:
                currentUser.username,

              receiver:
                signal.sender,

              type:
                "answer",

              data:
                answer

            });

            console.log(
              "Answer Sent"
            );
          }

          // ANSWER

          if (
            signal.type === "answer"
          ) {

            console.log(
              "Answer Received"
            );

            await peerConnection
              .setRemoteDescription(
                new RTCSessionDescription(
                  signal.data
                )
              );
          }

          // ICE CANDIDATE

          if (
            signal.type === "candidate"
          ) {

            console.log(
              "ICE Candidate Received"
            );

            await peerConnection
              .addIceCandidate(
                new RTCIceCandidate(
                  signal.data
                )
              );
          }

        } catch (error) {

          console.error(
            "Signal Error:",
            error
          );

        }

      }
    );

    const init = async () => {

      try {

        const stream =
          await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: true
          });

        if (
          localVideoRef.current
        ) {

          localVideoRef.current.srcObject =
            stream;

        }

        const peerConnection =
          new RTCPeerConnection();

        peerConnectionRef.current =
          peerConnection;

        stream
          .getTracks()
          .forEach(track => {

            peerConnection.addTrack(
              track,
              stream
            );

          });

        peerConnection.ontrack =
          (event) => {

            console.log(
              "Remote Stream Received"
            );

            if (
              remoteVideoRef.current
            ) {

              remoteVideoRef.current.srcObject =
                event.streams[0];

            }

          };

        peerConnection.onicecandidate =
          (event) => {

            const targetFriend = friendUsernameRef.current;

            if (
              event.candidate && targetFriend
            ) {

              console.log(
                "ICE Candidate Sent to",
                targetFriend
              );

              sendVideoSignal({

                sender:
                  currentUser.username,

                receiver:
                  targetFriend,

                type:
                  "candidate",

                data:
                  event.candidate

              });

            }

          };

      } catch (error) {

        console.error(
          "Camera Error:",
          error
        );

      }

    };

    init();

  }, [currentUser]);

  const startCall = async () => {

    try {

      console.log(
        "Start Call Clicked"
      );

      const peerConnection =
        peerConnectionRef.current;

      if (
        !peerConnection
      ) {

        console.log(
          "PeerConnection NULL"
        );

        return;
      }

      const offer =
        await peerConnection
          .createOffer();

      await peerConnection
        .setLocalDescription(
          offer
        );

      sendVideoSignal({

        sender:
          currentUser.username,

        receiver:
          friendUsername,

        type:
          "offer",

        data:
          offer

      });

      console.log(
        "Offer Sent",
        offer
      );

    } catch (error) {

      console.error(
        "Start Call Error:",
        error
      );

    }

  };

  return (

    <div className="min-h-screen bg-gray-50 text-black">
      <Navbar />

      <div className="max-w-5xl mx-auto p-6 md:p-10">

        <h1 className="text-3xl font-bold mb-6 text-black">
          Live WebRTC Video Call
        </h1>

        <div className="mb-6 bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-3 items-center text-black">
          <input
            value={friendUsername}
            onChange={(e) =>
              setFriendUsername(
                e.target.value
              )
            }
            placeholder="Enter Friend's Username..."
            className="border border-gray-300 p-3 rounded-xl flex-1 focus:outline-none focus:ring-2 focus:ring-purple-600 w-full text-black placeholder-gray-500 font-medium bg-white"
          />

          <button
            onClick={startCall}
            className="bg-green-600 hover:bg-green-700 active:scale-95 text-white font-bold px-8 py-3 rounded-xl shadow transition-all duration-200 cursor-pointer w-full md:w-auto"
          >
            Start Call
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm text-black">

            <h2 className="font-bold text-black mb-3 flex items-center gap-2">
              <span>👤</span> You ({currentUser?.username || "Local"})
            </h2>

            <video
              ref={localVideoRef}
              autoPlay
              playsInline
              muted
              className="border border-gray-200 rounded-xl w-full bg-black aspect-video object-cover"
            />

          </div>

          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm text-black">

            <h2 className="font-bold text-black mb-3 flex items-center gap-2">
              <span>👥</span> Friend ({friendUsername || "Remote"})
            </h2>

            <video
              ref={remoteVideoRef}
              autoPlay
              playsInline
              className="border border-gray-200 rounded-xl w-full bg-black aspect-video object-cover"
            />

          </div>

        </div>

      </div>

    </div>

  );

}

export default VideoCall;