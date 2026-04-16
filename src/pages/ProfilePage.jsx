import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Post from "../components/Post";

const PROFILE_POSTS = [
  {
    id: 1,
    author: { name: "Juan Pérez", avatar: "https://www.w3schools.com/w3images/avatar3.png", username: "@juanperez" },
    time: "Hace 2 horas",
    content: "¡Nuevo diseño de interfaz terminado! 🎨 ¿Qué opinan?",
    image: "https://www.w3schools.com/w3images/nature.jpg",
    likes: 24,
    comments: 6,
  },
  {
    id: 2,
    author: { name: "Juan Pérez", avatar: "https://www.w3schools.com/w3images/avatar3.png", username: "@juanperez" },
    time: "Ayer",
    content: "Feliz de anunciar que me uniré al equipo de diseño como colaborador. 🚀",
    image: null,
    likes: 58,
    comments: 12,
  },
];

const ProfilePage = () => {
  return (
    <div className="w3-theme-l5" style={{ minHeight: "100vh" }}>
      <Navbar />

      <div className="w3-container w3-content" style={{ maxWidth: "1400px", marginTop: "80px" }}>
        <div className="w3-row">

          {/* Columna izquierda */}
          <div className="w3-col m3">
            <div className="w3-card w3-round w3-white">
              <div className="w3-container">
                <h4 className="w3-center">Mi perfil</h4>
                <p className="w3-center">
                  <img src="https://www.w3schools.com/w3images/avatar3.png" className="w3-circle" style={{ height: "106px", width: "106px" }} alt="Avatar" />
                </p>
                <hr />
                <p><i className="fa fa-pencil fa-fw w3-margin-right w3-text-theme"></i>Diseñador UI</p>
                <p><i className="fa fa-home fa-fw w3-margin-right w3-text-theme"></i>Londres, Reino Unido</p>
                <p><i className="fa fa-birthday-cake fa-fw w3-margin-right w3-text-theme"></i>1 de abril, 1988</p>
                <p><i className="fa fa-users fa-fw w3-margin-right w3-text-theme"></i>1.2k seguidores · 345 siguiendo</p>
                <button className="w3-button w3-block w3-theme-d2 w3-margin-bottom w3-round">
                  <i className="fa fa-pencil w3-margin-right"></i>Editar perfil
                </button>
              </div>
            </div>
            <br />

            {/* Fotos */}
            <div className="w3-card w3-round w3-white">
              <div className="w3-container w3-padding">
                <p><i className="fa fa-camera w3-margin-right"></i><strong>Fotos</strong></p>
                <div className="w3-row-padding">
                  {["lights", "nature", "mountains"].map((img) => (
                    <div key={img} className="w3-third">
                      <img src={`https://www.w3schools.com/w3images/${img}.jpg`} style={{ width: "100%" }} className="w3-margin-bottom" alt={img} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Columna central */}
          <div className="w3-col m7">
            {/* Portada */}
            <div className="w3-card w3-round w3-white w3-margin-bottom">
              <img src="https://www.w3schools.com/w3images/forest.jpg" alt="Portada" style={{ width: "100%", maxHeight: "200px", objectFit: "cover" }} />
              <div className="w3-container w3-padding">
                <h3>Juan Pérez <span className="w3-opacity w3-medium">@juanperez</span></h3>
                <p>Diseñador UI/UX. Amante del café y la fotografía. #w3css</p>
              </div>
            </div>

            {/* Publicar */}
            <div className="w3-card w3-round w3-white w3-margin-bottom">
              <div className="w3-container w3-padding">
                <h6 className="w3-opacity">¿Qué estás pensando?</h6>
                <p contentEditable="true" className="w3-border w3-padding w3-round" suppressContentEditableWarning>
                  Comparte algo...
                </p>
                <button type="button" className="w3-button w3-theme w3-round">
                  <i className="fa fa-pencil w3-margin-right"></i>Publicar
                </button>
              </div>
            </div>

            {/* Posts del perfil */}
            {PROFILE_POSTS.map((post) => (
              <Post key={post.id} {...post} />
            ))}
          </div>

          {/* Columna derecha */}
          <div className="w3-col m2">
            <div className="w3-card w3-round w3-white w3-center w3-padding-16">
              <p><i className="fa fa-calendar w3-margin-right"></i>Próximos eventos</p>
              <p><strong>Reunión de diseño</strong><br />Viernes 15:00</p>
              <button className="w3-button w3-block w3-theme-l4 w3-round">Info</button>
            </div>
            <br />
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

export default ProfilePage;