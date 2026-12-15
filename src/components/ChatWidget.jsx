import { useState } from "react";
import { useNavigate } from "react-router";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    { isBot: true, text: "Ciao! Come posso aiutarti?" },
  ]);
  const navigate = useNavigate();
  async function handleSubmit(event) {
    event.preventDefault();
    if (text.trim() === "") return;
    const userMessage = { isBot: false, text: text };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setText("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await response.json();
      // Controlla che l'utente non voglia aggiungere un nuovo gioco al vault
      if (response.ok && data.reply.trim() === "ADD_GAME") {
        setMessages([
          ...newMessages,
          {
            isBot: true,
            text: "Per aggiungere un gioco ti porto alla pagina dedicata (serve il login).",
          },
        ]);
        navigate("/new-game");
        // Validazioni
      } else if (response.ok) {
        setMessages([...newMessages, { isBot: true, text: data.reply }]);
      } else if (response.ok === 500) {
        setMessages([
          ...newMessages,
          {
            isBot: true,
            text: "Ops, qualcosa è andato storto! Riprova più tardi.",
          },
        ]);
      }
    } catch {
      setMessages([
        ...newMessages,
        { isBot: true, text: "Server non raggiungibile" },
      ]);
    }
    setIsLoading(false);
  }
  return (
    <div className="chat-widget">
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">Assistente</div>

          <div className="chat-messages">
            {messages.map((message, index) => (
              <p
                key={index}
                className={
                  message.isBot ? "chat-message bot" : "chat-message user"
                }
              >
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
            <button className="send-button" type="submit" disabled={isLoading}>
              {isLoading ? "..." : "Invia"}
            </button>
          </form>
        </div>
      )}

      <button className="chat-button" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "✖" : "💬"}
      </button>
    </div>
  );
}
