/**
 * ChatCard component - Ítem de la lista de conversaciones
 * Props:
 * - contact: { name, avatar, lastMessage, time, unread }
 * - isActive: boolean
 * - onClick: función al hacer click
 */
const ChatCard = ({
  contact = {
    name: "Jane Doe",
    avatar: "https://www.w3schools.com/w3images/avatar5.png",
    lastMessage: "Hola, ¿cómo estás?",
    time: "10:30",
    unread: 0,
  },
  isActive = false,
  onClick = () => {},
}) => {
  return (
    <li
      className={`w3-padding-16 w3-hover-theme ${isActive ? "w3-theme-l4" : ""}`}
      style={{ cursor: "pointer", borderBottom: "1px solid #eee", listStyle: "none" }}
      onClick={onClick}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        {/* Avatar con indicador online */}
        <div style={{ position: "relative", flexShrink: 0 }}>
          <img
            src={contact.avatar}
            alt={contact.name}
            className="w3-circle"
            style={{ width: "50px", height: "50px", objectFit: "cover" }}
          />
          {contact.online && (
            <span
              style={{
                position: "absolute",
                bottom: "2px",
                right: "2px",
                width: "12px",
                height: "12px",
                backgroundColor: "#4CAF50",
                borderRadius: "50%",
                border: "2px solid white",
              }}
            />
          )}
        </div>

        {/* Info de la conversación */}
        <div style={{ flex: 1, overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <strong className="w3-large">{contact.name}</strong>
            <span className="w3-opacity w3-small">{contact.time}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span
              className="w3-opacity"
              style={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                maxWidth: "160px",
              }}
            >
              {contact.lastMessage}
            </span>
            {contact.unread > 0 && (
              <span className="w3-badge w3-theme-d2">{contact.unread}</span>
            )}
          </div>
        </div>
      </div>
    </li>
  );
};

export default ChatCard;