import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

export default function Chat({ token, username, onLogout }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    socket.on("receive_message", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, []);

  const sendMessage = () => {
    if (input.trim() === "") return;

    const message = {
      username,
      text: input.trim(),
    };

    socket.emit("send_message", message);
    setMessages((prev) => [...prev, { ...message, self: true }]);
    setInput("");
  };

  return (
    <div className="chat-container" style={{ position: "relative" }}>
      <button
        onClick={onLogout}
        style={{
          position: "absolute",
          top: 10,
          right: 10,
          padding: "8px 12px",
          cursor: "pointer",
          borderRadius: "6px",
          border: "none",
          backgroundColor: "#ff5555",
          color: "white",
          fontWeight: "bold",
        }}
      >
        Logout
      </button>

      <div
        className="messages"
        style={{
          padding: 20,
          height: "70vh",
          overflowY: "auto",
          backgroundColor: "#2c2c44",
          color: "white",
        }}
      >
        {messages.map((msg, idx) => (
          <p key={idx} className={`message ${msg.self ? "self" : ""}`}>
            <b>{msg.username}:</b> {msg.text}
          </p>
        ))}
      </div>

      <div
        className="input-area"
        style={{ display: "flex", padding: 10, backgroundColor: "#1e1e2f" }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          style={{
            flex: 1,
            padding: 10,
            borderRadius: 20,
            border: "none",
            outline: "none",
          }}
        />
        <button
          onClick={sendMessage}
          style={{
            marginLeft: 10,
            padding: "10px 20px",
            borderRadius: 20,
            cursor: "pointer",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
