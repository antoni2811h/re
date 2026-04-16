import { useState } from "react";

/**
 * Post component
 * Props:
 * - author: { name, avatar, username }
 * - time: string (ej. "1 min", "Hace 2 horas")
 * - content: string
 * - image: string (url opcional)
 * - likes: number
 * - comments: number
 */
const Post = ({
  author = {
    name: "John Doe",
    avatar: "https://www.w3schools.com/w3images/avatar2.png",
    username: "@johndoe",
  },
  time = "1 min",
  content = "",
  image = null,
  likes = 0,
 /*  comments = 0, */
}) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [commentList, setCommentList] = useState([]);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  const handleComment = () => {
    if (commentText.trim() === "") return;
    setCommentList([
      ...commentList,
      { text: commentText, author: "Tú", time: "Ahora" },
    ]);
    setCommentText("");
  };

  return (
    <div className="w3-container w3-card w3-white w3-round w3-margin">
      <br />
      {/* Cabecera del post */}
      <div style={{ overflow: "hidden" }}>
        <img
          src={author.avatar}
          alt="Avatar"
          className="w3-left w3-circle w3-margin-right"
          style={{ width: "60px" }}
        />
        <span className="w3-right w3-opacity w3-small">{time}</span>
        <h4 style={{ margin: "0 0 2px 0" }}>{author.name}</h4>
        <span className="w3-opacity w3-small">{author.username}</span>
      </div>
      <hr className="w3-clear" />

      {/* Contenido */}
      <p>{content}</p>

      {/* Imagen opcional */}
      {image && (
        <img
          src={image}
          alt="Post"
          style={{ width: "100%" }}
          className="w3-margin-bottom"
        />
      )}

      {/* Estadísticas */}
      {(likeCount > 0 || commentList.length > 0) && (
        <p className="w3-opacity w3-small">
          {likeCount > 0 && (
            <span className="w3-margin-right">
              <i className="fa fa-thumbs-up w3-text-blue"></i> {likeCount}
            </span>
          )}
          {commentList.length > 0 && (
            <span>
              <i className="fa fa-comment"></i> {commentList.length} comentario
              {commentList.length !== 1 ? "s" : ""}
            </span>
          )}
        </p>
      )}

      <hr style={{ margin: "8px 0" }} />

      {/* Botones de acción */}
      <div className="w3-margin-bottom">
        <button
          type="button"
          onClick={handleLike}
          className={`w3-button w3-round w3-margin-right ${
            liked ? "w3-theme-d2" : "w3-theme-l3"
          }`}
          style={{ marginBottom: "8px" }}
        >
          <i className={`fa fa-thumbs-${liked ? "up" : "up"}`}></i>{" "}
          {liked ? "Te gusta" : "Me gusta"}
        </button>
        <button
          type="button"
          onClick={() => setShowComments(!showComments)}
          className="w3-button w3-round w3-theme-l3"
          style={{ marginBottom: "8px" }}
        >
          <i className="fa fa-comment"></i> Comentar
        </button>
      </div>

      {/* Sección de comentarios */}
      {showComments && (
        <div className="w3-padding-bottom">
          {/* Lista de comentarios */}
          {commentList.map((c, i) => (
            <div key={i} className="w3-panel w3-theme-l5 w3-round w3-margin-bottom">
              <p>
                <strong>{c.author}</strong>{" "}
                <span className="w3-opacity w3-small">{c.time}</span>
              </p>
              <p>{c.text}</p>
            </div>
          ))}

          {/* Input nuevo comentario */}
          <div className="w3-row">
            <div className="w3-col" style={{ width: "calc(100% - 100px)" }}>
              <input
                className="w3-input w3-border w3-round"
                type="text"
                placeholder="Escribe un comentario..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleComment()}
              />
            </div>
            <div className="w3-col" style={{ width: "100px", paddingLeft: "8px" }}>
              <button
                onClick={handleComment}
                className="w3-button w3-theme-d2 w3-round w3-block"
              >
                <i className="fa fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Post;