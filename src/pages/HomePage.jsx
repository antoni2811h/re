import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Post from "../components/Post";
import UserCard from "../components/UserCard";

const POSTS = [
  {
    id: 1,
    author: { name: "John Doe", avatar: "https://www.w3schools.com/w3images/avatar2.png", username: "@johndoe" },
    time: "1 min",
    content: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image: "https://www.w3schools.com/w3images/lights.jpg",
    likes: 12,
    comments: 3,
  },
  {
    id: 2,
    author: { name: "Jane Doe", avatar: "https://www.w3schools.com/w3images/avatar5.png", username: "@janedoe" },
    time: "16 min",
    content: "¡Miren este atardecer increíble! 🌅 La naturaleza siempre sorprende.",
    image: "https://www.w3schools.com/w3images/nature.jpg",
    likes: 47,
    comments: 8,
  },
  {
    id: 3,
    author: { name: "Angie Jane", avatar: "https://www.w3schools.com/w3images/avatar6.png", username: "@angiejane" },
    time: "32 min",
    content: "¿Han visto esto? La nueva tendencia en diseño UI para 2025 es increíble. ¿Qué opinan?",
    image: null,
    likes: 5,
    comments: 2,
  },
];

const HomePage = () => {
  return (
    <div className="w3-theme-l5" style={{ minHeight: "100vh" }}>
      <Navbar />

      <div className="w3-container w3-content" style={{ maxWidth: "1400px", marginTop: "80px" }}>
        <div className="w3-row">

          {/* ── Columna izquierda: Perfil + Grupos + Intereses ── */}
          <div className="w3-col m3">
            {/* Mini perfil */}
            <div className="w3-card w3-round w3-white">
              <div className="w3-container">
                <h4 className="w3-center">Mi Perfil</h4>
                <p className="w3-center">
                  <img
                    src="https://www.w3schools.com/w3images/avatar3.png"
                    className="w3-circle"
                    style={{ height: "106px", width: "106px" }}
                    alt="Avatar"
                  />
                </p>
                <hr />
                <p><i className="fa fa-pencil fa-fw w3-margin-right w3-text-theme"></i>Diseñador UI/UX</p>
                <p><i className="fa fa-home fa-fw w3-margin-right w3-text-theme"></i>Londres, UK</p>
                <p><i className="fa fa-birthday-cake fa-fw w3-margin-right w3-text-theme"></i>1 de abril, 1988</p>
                <p><i className="fa fa-users fa-fw w3-margin-right w3-text-theme"></i>1.2k seguidores · 345 siguiendo</p>
                <a href="/profile" className="w3-button w3-block w3-theme-d2 w3-margin-bottom w3-round">
                  <i className="fa fa-user w3-margin-right"></i>Ver mi perfil
                </a>
              </div>
            </div>
            <br />

            {/* Acordeón: Grupos / Eventos / Fotos */}
            <div className="w3-card w3-round">
              <div className="w3-white">
                <details>
                  <summary className="w3-button w3-block w3-theme-l1 w3-left-align" style={{ padding: "12px 16px" }}>
                    <i className="fa fa-circle-o-notch fa-fw w3-margin-right"></i>Mis Grupos
                  </summary>
                  <div className="w3-container w3-padding">
                    <p><a href="/groups"><i className="fa fa-users w3-margin-right"></i>Diseñadores UI/UX</a></p>
                    <p><a href="/groups"><i className="fa fa-users w3-margin-right"></i>Desarrollo Web</a></p>
                    <p><a href="/groups"><i className="fa fa-users w3-margin-right"></i>Fotografía Creativa</a></p>
                  </div>
                </details>
                <details>
                  <summary className="w3-button w3-block w3-theme-l1 w3-left-align" style={{ padding: "12px 16px" }}>
                    <i className="fa fa-calendar-check-o fa-fw w3-margin-right"></i>Mis Eventos
                  </summary>
                  <div className="w3-container w3-padding">
                    <p><strong>Reunión de diseño</strong><br /><span className="w3-opacity">Viernes 15:00</span></p>
                  </div>
                </details>
                <details>
                  <summary className="w3-button w3-block w3-theme-l1 w3-left-align" style={{ padding: "12px 16px" }}>
                    <i className="fa fa-camera fa-fw w3-margin-right"></i>Mis Fotos
                  </summary>
                  <div className="w3-row-padding w3-container w3-padding">
                    <br />
                    {["lights", "nature", "mountains", "forest"].map((img) => (
                      <div key={img} className="w3-half">
                        <img src={`https://www.w3schools.com/w3images/${img}.jpg`} style={{ width: "100%" }} className="w3-margin-bottom" alt={img} />
                      </div>
                    ))}
                  </div>
                </details>
              </div>
            </div>
            <br />

            {/* Intereses */}
            <div className="w3-card w3-round w3-white w3-hide-small">
              <div className="w3-container w3-padding">
                <p><i className="fa fa-tags w3-margin-right"></i><strong>Intereses</strong></p>
                <p>
                  {["Noticias", "W3Schools", "Diseño", "Juegos", "Amigos", "Comida", "Arte", "Fotos"].map((tag, i) => (
                    <span key={tag} className={`w3-tag w3-small w3-theme-d${Math.min(i + 1, 5)} w3-margin-bottom w3-margin-right`}>
                      {tag}
                    </span>
                  ))}
                </p>
              </div>
            </div>
            <br />

            {/* Alerta */}
            <div className="w3-container w3-display-container w3-round w3-theme-l4 w3-border w3-theme-border w3-margin-bottom w3-hide-small">
              <p><strong>👀 ¡Hey!</strong></p>
              <p>Personas están viendo tu perfil. <a href="/profile">Descubre quiénes.</a></p>
            </div>
          </div>

          {/* ── Columna central: Feed ── */}
          <div className="w3-col m7">
            {/* Crear publicación */}
            <div className="w3-row-padding">
              <div className="w3-col m12">
                <div className="w3-card w3-round w3-white">
                  <div className="w3-container w3-padding">
                    <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "8px" }}>
                      <img src="https://www.w3schools.com/w3images/avatar3.png" className="w3-circle" style={{ width: "40px", height: "40px" }} alt="Avatar" />
                      <span className="w3-opacity">¿Qué estás pensando, Juan?</span>
                    </div>
                    <p contentEditable="true" className="w3-border w3-padding w3-round" suppressContentEditableWarning>
                      Escribe algo...
                    </p>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button type="button" className="w3-button w3-theme w3-round">
                        <i className="fa fa-pencil w3-margin-right"></i>Publicar
                      </button>
                      <button type="button" className="w3-button w3-theme-l3 w3-round">
                        <i className="fa fa-image w3-margin-right"></i>Foto
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Posts */}
            {POSTS.map((post) => (
              <Post key={post.id} {...post} />
            ))}
          </div>

          {/* ── Columna derecha: Eventos + Solicitudes + Ads ── */}
          <div className="w3-col m2">
            {/* Evento */}
            <div className="w3-card w3-round w3-white w3-center">
              <div className="w3-container">
                <p><i className="fa fa-calendar w3-margin-right"></i><strong>Próximos Eventos</strong></p>
                <img src="https://www.w3schools.com/w3images/forest.jpg" alt="Evento" style={{ width: "100%" }} />
                <p><strong>Feriado</strong></p>
                <p>Viernes 15:00</p>
                <button className="w3-button w3-block w3-theme-l4 w3-round w3-margin-bottom">Info</button>
              </div>
            </div>
            <br />

            {/* Solicitud de amistad */}
            <UserCard
              user={{ name: "Jane Doe", avatar: "https://www.w3schools.com/w3images/avatar6.png", mutualFriends: 5 }}
              variant="friend-request"
            />
            <br />

            {/* Ads */}
            <div className="w3-card w3-round w3-white w3-padding-16 w3-center w3-opacity">
              <i className="fa fa-bullhorn w3-xxlarge"></i>
              <p>Espacio publicitario</p>
            </div>
          </div>

        </div>
      </div>

      <br />
      <Footer />
    </div>
  );
};

export default HomePage;