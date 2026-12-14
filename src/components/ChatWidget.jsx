import { useState } from "react";
import "./ChatWidget.css";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState("");
  function handleSubmit() {
    if (text.trim() === "") return;
  }
  return (
    <div className="chat-widget">
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">Assistente</div>

          <div className="chat-messages">
            {messages.map((message, index) => (
              <p key={index} className={`chat-message ${message.sender}`}>
                {message.text}
              </p>
            ))}
          </div>

          <form className="chat-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Scrivi un messaggio..."
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
            <button type="submit">Invia</button>
          </form>
        </div>
      )}

      <button className="chat-button" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "✖" : "💬"}
      </button>
    </div>
  );
}
