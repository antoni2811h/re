import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const NotFoundPage = () => {
  return (
    <div className="w3-theme-l5" style={{ minHeight: "100vh" }}>
      <Navbar isAuthenticated={true} />
      <div className="w3-container w3-content w3-center" style={{ maxWidth: "600px", marginTop: "120px" }}>
        <div className="w3-card w3-round w3-white w3-padding-32">
          <i className="fa fa-exclamation-triangle w3-jumbo w3-text-orange"></i>
          <h1 className="w3-xxxlarge">404</h1>
          <h3>Página no encontrada</h3>
          <p className="w3-opacity">La página que buscas no existe o fue movida.</p>
          <a href="/" className="w3-button w3-theme-d2 w3-round w3-padding-large">
            <i className="fa fa-home w3-margin-right"></i>Volver al inicio
          </a>
        </div>
      </div>
      <br />
      <Footer />
    </div>
  );
};

export default NotFoundPage;