import React, { useState, useEffect } from "react";
import axios from "axios";

function ChatRoom() {
  const [user, setUser] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  // Charger les messages depuis le backend
  useEffect(() => {
    axios.get("http://localhost:5000/messages")
      .then((res) => setMessages(res.data))
      .catch((err) => console.error(err));
  }, []);

  const sendMessage = async () => {
    if (!user || !message) return;

    try {
      const res = await axios.post("http://localhost:5000/messages", { user, message });
      setMessage(""); // vider le champ
      setMessages((prev) => [...prev, res.data]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Salon de discussion</h1>
      <input
        type="text"
        placeholder="Votre nom"
        value={user}
        onChange={(e) => setUser(e.target.value)}
      />
      <input
        type="text"
        placeholder="Votre message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button onClick={sendMessage}>Envoyer</button>

      <ul>
        {messages.map((msg) => (
          <li key={msg._id}>
            {msg.user} : {msg.message}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ChatRoom;
