import { useState, useRef, useEffect } from "react";

/**
 * Chat component - Ventana de conversación activa
 * Props:
 * - contact: { name, avatar, isOnline }
 * - initialMessages: array de mensajes
 */
const Chat = ({
  contact = {
    name: "Jane Doe",
    avatar: "https://www.w3schools.com/w3images/avatar5.png",
    isOnline: true,
  },
  initialMessages = [
    { id: 1, from: "them", text: "¡Hola! ¿Cómo va el diseño?", time: "10:28" },
    { id: 2, from: "me", text: "Muy bien, casi terminado. ¿Te gustó la última versión?", time: "10:30" },
    { id: 3, from: "them", text: "Sí, está genial. Solo unos ajustes en los colores.", time: "10:32" },
  ],
}) => {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  // Scroll al último mensaje automáticamente
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (input.trim() === "") return;
    const now = new Date();
    const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;
    setMessages([
      ...messages,
      { id: Date.now(), from: "me", text: input.trim(), time },
    ]);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="w3-card w3-round w3-white" style={{ display: "flex", flexDirection: "column", height: "520px" }}>
      {/* Cabecera */}
      <div className="w3-container w3-padding-16 w3-theme-d2" style={{ borderRadius: "4px 4px 0 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ position: "relative" }}>
            <img
              src={contact.avatar}
              alt={contact.name}
              className="w3-circle"
              style={{ width: "42px", height: "42px" }}
            />
            {contact.isOnline && (
              <span
                style={{
                  position: "absolute",
                  bottom: "1px",
                  right: "1px",
                  width: "11px",
                  height: "11px",
                  backgroundColor: "#4CAF50",
                  borderRadius: "50%",
                  border: "2px solid white",
                }}
              />
            )}
          </div>
          <div>
            <h4 style={{ margin: 0 }}>{contact.name}</h4>
            <span className="w3-opacity w3-small">
              {contact.isOnline ? "Activa ahora" : "Desconectada"}
            </span>
          </div>
        </div>
      </div>

      {/* Área de mensajes */}
      <div
        className="w3-container w3-padding-16"
        style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: "8px" }}
      >
        {messages.map((msg) =>
          msg.from === "them" ? (
            // Mensaje recibido
            <div key={msg.id} style={{ display: "flex", justifyContent: "flex-start" }}>
              <div
                className="w3-panel w3-theme-l5 w3-round-large"
                style={{ maxWidth: "75%", margin: 0, padding: "10px 14px" }}
              >
                <p style={{ margin: 0, fontSize: "13px" }} className="w3-opacity">
                  <strong>{contact.name}</strong> · {msg.time}
                </p>
                <p style={{ margin: "4px 0 0 0" }}>{msg.text}</p>
              </div>
            </div>
          ) : (
            // Mensaje enviado
            <div key={msg.id} style={{ display: "flex", justifyContent: "flex-end" }}>
              <div
                className="w3-panel w3-theme-d1 w3-round-large"
                style={{ maxWidth: "75%", margin: 0, padding: "10px 14px" }}
              >
                <p style={{ margin: 0, fontSize: "13px" }} className="w3-opacity">
                  <strong>Tú</strong> · {msg.time}
                </p>
                <p style={{ margin: "4px 0 0 0" }}>{msg.text}</p>
              </div>
            </div>
          )
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input de mensaje */}
      <div className="w3-container w3-padding-16" style={{ borderTop: "1px solid #ddd" }}>
        <div className="w3-row">
          <div className="w3-col" style={{ width: "calc(100% - 110px)" }}>
            <input
              className="w3-input w3-border w3-round"
              type="text"
              placeholder="Escribe un mensaje..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="w3-col" style={{ width: "110px", paddingLeft: "8px" }}>
            <button
              className="w3-button w3-theme-d2 w3-round w3-block"
              onClick={sendMessage}
            >
              <i className="fa fa-paper-plane"></i> Enviar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;