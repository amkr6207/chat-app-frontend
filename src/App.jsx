import React, { useState, useEffect } from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import Chat from "./components/Chat";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [username, setUsername] = useState(
    localStorage.getItem("username") || ""
  );

  const handleLogin = (token, username) => {
    localStorage.setItem("token", token);
    localStorage.setItem("username", username);
    setToken(token);
    setUsername(username);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    setToken("");
    setUsername("");
  };

  // Optional: sync state if localStorage changes elsewhere
  useEffect(() => {
    const storedToken = localStorage.getItem("token") || "";
    const storedUsername = localStorage.getItem("username") || "";
    setToken(storedToken);
    setUsername(storedUsername);
  }, []);

  if (!token) {
    return (
      <div>
        <Register />
        <hr />
        <Login onLogin={handleLogin} />
      </div>
    );
  }

  return <Chat token={token} username={username} onLogout={handleLogout} />;
}
