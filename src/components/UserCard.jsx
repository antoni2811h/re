import { useState } from "react";

/**
 * UserCard component
 * Props:
 * - user: { name, avatar, mutualFriends }
 * - variant: "friend-request" | "suggestion" | "friend"
 */
const UserCard = ({
  user = {
    name: "Jane Doe",
    avatar: "https://www.w3schools.com/w3images/avatar6.png",
    mutualFriends: 3,
  },
  variant = "friend-request",
}) => {
  const [status, setStatus] = useState("pending"); // pending | accepted | declined | following

  if (variant === "friend-request") {
    return (
      <div className="w3-card w3-round w3-white w3-center w3-padding-16">
        <p className="w3-opacity">
          <i className="fa fa-user-plus w3-margin-right"></i>Solicitud de amistad
        </p>
        <img
          src={user.avatar}
          alt="Avatar"
          className="w3-circle"
          style={{ width: "70px" }}
        />
        <br />
        <strong>{user.name}</strong>
        {user.mutualFriends > 0 && (
          <p className="w3-opacity w3-small">
            {user.mutualFriends} amigos en común
          </p>
        )}

        {status === "pending" ? (
          <div className="w3-row w3-margin-top">
            <div className="w3-half w3-padding-small">
              <button
                className="w3-button w3-block w3-green w3-round"
                onClick={() => setStatus("accepted")}
                title="Aceptar"
              >
                <i className="fa fa-check"></i> Aceptar
              </button>
            </div>
            <div className="w3-half w3-padding-small">
              <button
                className="w3-button w3-block w3-red w3-round"
                onClick={() => setStatus("declined")}
                title="Rechazar"
              >
                <i className="fa fa-remove"></i> Rechazar
              </button>
            </div>
          </div>
        ) : status === "accepted" ? (
          <p className="w3-text-green w3-margin-top">
            <i className="fa fa-check-circle"></i> ¡Ahora son amigos!
          </p>
        ) : (
          <p className="w3-text-red w3-margin-top">
            <i className="fa fa-times-circle"></i> Solicitud rechazada
          </p>
        )}
      </div>
    );
  }

  if (variant === "suggestion") {
    return (
      <div className="w3-card w3-round w3-white w3-padding-16">
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <img
            src={user.avatar}
            alt="Avatar"
            className="w3-circle"
            style={{ width: "50px", height: "50px", flexShrink: 0 }}
          />
          <div style={{ flex: 1 }}>
            <strong>{user.name}</strong>
            {user.mutualFriends > 0 && (
              <p className="w3-opacity w3-small" style={{ margin: 0 }}>
                {user.mutualFriends} amigos en común
              </p>
            )}
          </div>
          <button
            className={`w3-button w3-round w3-small ${
              status === "following" ? "w3-theme-d2" : "w3-green"
            }`}
            onClick={() =>
              setStatus(status === "following" ? "pending" : "following")
            }
          >
            <i className={`fa fa-${status === "following" ? "check" : "plus"}`}></i>{" "}
            {status === "following" ? "Siguiendo" : "Seguir"}
          </button>
        </div>
      </div>
    );
  }

  // variant === "friend"
  return (
    <div className="w3-padding-16" style={{ borderBottom: "1px solid #eee" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <img
          src={user.avatar}
          alt="Avatar"
          className="w3-circle"
          style={{ width: "45px", height: "45px", flexShrink: 0 }}
        />
        <div style={{ flex: 1 }}>
          <strong>{user.name}</strong>
          {user.mutualFriends > 0 && (
            <p className="w3-opacity w3-small" style={{ margin: 0 }}>
              {user.mutualFriends} amigos en común
            </p>
          )}
        </div>
        <a
          href="/messages"
          className="w3-button w3-round w3-small w3-theme-l3"
          title="Enviar mensaje"
        >
          <i className="fa fa-envelope"></i>
        </a>
      </div>
    </div>
  );
};

export default UserCard;