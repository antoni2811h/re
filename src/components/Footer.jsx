const Footer = () => {
  return (
    <>
      <footer className="w3-container w3-theme-d3 w3-padding-16">
        <div className="w3-row">
          <div className="w3-col m4">
            <h5>
              <i className="fa fa-home w3-margin-right"></i>RedSocial
            </h5>
            <p className="w3-opacity">Conectando personas desde 2025.</p>
          </div>
          <div className="w3-col m4">
            <h5>Enlaces</h5>
            <ul className="w3-ul w3-opacity">
              <li><a href="/" className="w3-hover-text-white">Inicio</a></li>
              <li><a href="/profile" className="w3-hover-text-white">Perfil</a></li>
              <li><a href="/groups" className="w3-hover-text-white">Grupos</a></li>
            </ul>
          </div>
          <div className="w3-col m4">
            <h5>Legal</h5>
            <ul className="w3-ul w3-opacity">
              <li><a href="#" className="w3-hover-text-white">Privacidad</a></li>
              <li><a href="#" className="w3-hover-text-white">Términos de uso</a></li>
              <li><a href="#" className="w3-hover-text-white">Cookies</a></li>
            </ul>
          </div>
        </div>
      </footer>
      <footer className="w3-container w3-theme-d5 w3-padding">
        <p className="w3-opacity">
          RedSocial © 2025 · Hecho con{" "}
          <i className="fa fa-heart w3-text-red"></i> usando{" "}
          <a href="https://www.w3schools.com/w3css/" target="_blank" rel="noreferrer" className="w3-hover-text-white">
            W3.CSS
          </a>
        </p>
      </footer>
    </>
  );
};

export default Footer;