import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Chat from "../components/Chat";
import ChatCard from "../components/ChatCard";

const CONVERSATIONS = [
  {
    id: 1,
    name: "Jane Doe",
    avatar: "https://www.w3schools.com/w3images/avatar5.png",
    lastMessage: "Hola, ¿cómo estás?",
    time: "10:30",
    unread: 2,
    online: true,
    messages: [
      { id: 1, from: "them", text: "¡Hola! ¿Cómo va el diseño?", time: "10:28" },
      { id: 2, from: "me", text: "Muy bien, casi terminado. ¿Te gustó la última versión?", time: "10:30" },
      { id: 3, from: "them", text: "Sí, está genial. Solo unos ajustes en los colores.", time: "10:32" },
    ],
  },
  {
    id: 2,
    name: "Angie Jane",
    avatar: "https://www.w3schools.com/w3images/avatar6.png",
    lastMessage: "¿Viste el nuevo proyecto?",
    time: "Ayer",
    unread: 0,
    online: false,
    messages: [
      { id: 1, from: "them", text: "¿Viste el nuevo proyecto de diseño?", time: "09:00" },
      { id: 2, from: "me", text: "¡Sí! Está muy bueno, me encantó el concepto.", time: "09:15" },
    ],
  },
  {
    id: 3,
    name: "John Doe",
    avatar: "https://www.w3schools.com/w3images/avatar2.png",
    lastMessage: "¡Claro! Quedó genial.",
    time: "Ayer",
    unread: 0,
    online: false,
    messages: [
      { id: 1, from: "me", text: "¿Revisaste el prototipo?", time: "15:00" },
      { id: 2, from: "them", text: "¡Claro! Quedó genial.", time: "15:05" },
    ],
  },
];

const ChatPage = () => {
  const [activeId, setActiveId] = useState(1);
  const [search, setSearch] = useState("");

  const activeContact = CONVERSATIONS.find((c) => c.id === activeId);
  const filtered = CONVERSATIONS.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w3-theme-l5" style={{ minHeight: "100vh" }}>
      <Navbar />

      <div className="w3-container w3-content" style={{ maxWidth: "1200px", marginTop: "80px" }}>
        <div className="w3-row">

          {/* Lista de conversaciones */}
          <div className="w3-col m4">
            <div className="w3-card w3-round w3-white">
              <div className="w3-container w3-padding-16 w3-theme-d2">
                <h4><i className="fa fa-comments w3-margin-right"></i>Conversaciones</h4>
                <input
                  className="w3-input w3-border w3-round"
                  type="text"
                  placeholder="Buscar mensajes..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <ul style={{ margin: 0, padding: 0 }}>
                {filtered.map((c) => (
                  <ChatCard
                    key={c.id}
                    contact={c}
                    isActive={c.id === activeId}
                    onClick={() => setActiveId(c.id)}
                  />
                ))}
                {filtered.length === 0 && (
                  <li className="w3-padding-16 w3-center w3-opacity" style={{ listStyle: "none" }}>
                    Sin resultados
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* Ventana de chat activa */}
          <div className="w3-col m8">
            {activeContact ? (
              <Chat
                contact={{
                  name: activeContact.name,
                  avatar: activeContact.avatar,
                  isOnline: activeContact.online,
                }}
                initialMessages={activeContact.messages}
              />
            ) : (
              <div className="w3-card w3-round w3-white w3-center w3-padding-32">
                <i className="fa fa-comments w3-xxlarge w3-opacity"></i>
                <p className="w3-opacity">Selecciona una conversación</p>
              </div>
            )}
          </div>

        </div>
      </div>

      <br />
      <Footer />
    </div>
  );
};

export default ChatPage;