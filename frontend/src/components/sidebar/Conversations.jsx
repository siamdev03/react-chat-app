// src/components/sidebar/Conversations.jsx
import React, { useEffect, useState } from "react";
import useConversation from "../../zustand/useConversation.js";
import useUser from "../../zustand/useUser.js";
import { useSocketContext } from "../../context/SocketContext.jsx";

const Conversations = () => {
  const { authUser } = useUser(); // logged-in user
  const { conversations, addConversation } = useConversation(); // Zustand store
  const { socket, onlineUsers } = useSocketContext(); // socket context

  const [loading, setLoading] = useState(true);

  // Example: listen for incoming messages via socket
  useEffect(() => {
    if (!socket) return;

    const handleIncomingMessage = (message) => {
      addConversation(message); // add to Zustand store
    };

    socket.on("receive-message", handleIncomingMessage);

    return () => {
      socket.off("receive-message", handleIncomingMessage);
    };
  }, [socket, addConversation]);

  // Simple loading simulation (optional)
  useEffect(() => {
    setTimeout(() => setLoading(false), 200); // remove after fetching real data
  }, []);

  if (loading) return <div>Loading conversations...</div>;

  return (
    <div>
      <h2>Conversations</h2>
      {(conversations || []).length === 0 && <p>No conversations yet.</p>}

      {(conversations || []).map((conv) => {
        const isOnline = onlineUsers?.includes(conv.senderId);
        return (
          <div
            key={conv._id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "8px",
              borderBottom: "1px solid #ccc",
            }}
          >
            <span>{conv.senderName}: {conv.text}</span>
            {isOnline && <span style={{ color: "green" }}>● Online</span>}
          </div>
        );
      })}
    </div>
  );
};

export default Conversations;
