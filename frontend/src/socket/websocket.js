import { Client } from "@stomp/stompjs";

let stompClient = null;

export const connectSocket = (
  username,
  onMessage
) => {

  stompClient = new Client({

    brokerURL: "ws://localhost:8080/ws",

    reconnectDelay: 5000,

    onConnect: () => {

      console.log(
        "Connected to WebSocket"
      );

      // Chat Messages
      stompClient.subscribe(
        `/topic/chat/${username}`,
        (message) => {

          onMessage(
            JSON.parse(
              message.body
            )
          );

        }
      );

      // Video Signals
      stompClient.subscribe(
        "/topic/video",
        (message) => {

          console.log(
      "RAW VIDEO MESSAGE:",
      message.body
    );
           const signal =
      JSON.parse(message.body);

          console.log(
            "Video Signal:",
            signal
          );
          onMessage(signal);
        }
      );

    },

    onStompError: (frame) => {

      console.error(frame);

    }
  });

  stompClient.activate();
};

export const sendMessage = (
  message
) => {

  if (
    stompClient?.connected
  ) {

    stompClient.publish({

      destination:
        "/app/chat",

      body:
        JSON.stringify(
          message
        )

    });

  }
};

export const sendVideoSignal = (
  signal
) => {

  if (
    stompClient?.connected
  ) {

    stompClient.publish({

      destination:
        "/app/video",

      body:
        JSON.stringify(
          signal
        )

    });

  }
};