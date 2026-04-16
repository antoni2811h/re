import { useState } from "react";

/**
 * GroupCard component
 * Props:
 * - group: { name, image, members, newPosts }
 * - variant: "my-group" | "suggestion"
 */
const GroupCard = ({
  group = {
    name: "Diseñadores UI/UX",
    image: "https://www.w3schools.com/w3images/avatar2.png",
    members: 1200,
    newPosts: 15,
  },
  variant = "my-group",
}) => {
  const [joined, setJoined] = useState(false);

  const formatMembers = (n) => {
    if (n >= 1000) return (n / 1000).toFixed(1) + "k";
    return n;
  };

  if (variant === "my-group") {
    return (
      <li className="w3-padding-16" style={{ borderBottom: "1px solid #eee", listStyle: "none" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <img
            src={group.image}
            alt={group.name}
            className="w3-circle"
            style={{ width: "50px", height: "50px", objectFit: "cover", flexShrink: 0 }}
          />
          <div style={{ flex: 1 }}>
            <strong className="w3-large">{group.name}</strong>
            <br />
            <span className="w3-opacity">
              {formatMembers(group.members)} miembros
              {group.newPosts > 0 && (
                <>
                  {" · "}
                  <span className="w3-badge w3-theme-d2">{group.newPosts}</span>{" "}
                  nuevas
                </>
              )}
            </span>
          </div>
          <a
            href="/groups"
            className="w3-button w3-small w3-theme-d2 w3-round"
          >
            Ver grupo
          </a>
        </div>
      </li>
    );
  }

  // variant === "suggestion"
  return (
    <li className="w3-padding-16" style={{ borderBottom: "1px solid #eee", listStyle: "none" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <img
          src={group.image}
          alt={group.name}
          className="w3-circle"
          style={{ width: "50px", height: "50px", objectFit: "cover", flexShrink: 0 }}
        />
        <div style={{ flex: 1 }}>
          <strong className="w3-large">{group.name}</strong>
          <br />
          <span className="w3-opacity">{formatMembers(group.members)} miembros</span>
        </div>
        <button
          className={`w3-button w3-small w3-round ${
            joined ? "w3-theme-d2" : "w3-green"
          }`}
          onClick={() => setJoined(!joined)}
        >
          <i className={`fa fa-${joined ? "check" : "plus"}`}></i>{" "}
          {joined ? "Unido" : "Unirse"}
        </button>
      </div>
    </li>
  );
};

export default GroupCard;