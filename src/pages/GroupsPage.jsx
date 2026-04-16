import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import GroupCard from "../components/GroupCard";

const MY_GROUPS = [
  { id: 1, name: "Diseñadores UI/UX", image: "https://www.w3schools.com/w3images/avatar2.png", members: 1200, newPosts: 15 },
  { id: 2, name: "Desarrollo Web", image: "https://www.w3schools.com/w3images/avatar5.png", members: 3400, newPosts: 8 },
  { id: 3, name: "Fotografía Creativa", image: "https://www.w3schools.com/w3images/avatar6.png", members: 856, newPosts: 3 },
];

const SUGGESTED_GROUPS = [
  { id: 4, name: "Viajeros del mundo", image: "https://www.w3schools.com/w3images/forest.jpg", members: 5100, newPosts: 0 },
  { id: 5, name: "Tecnología y gadgets", image: "https://www.w3schools.com/w3images/lights.jpg", members: 8200, newPosts: 0 },
  { id: 6, name: "Cocina fácil", image: "https://www.w3schools.com/w3images/nature.jpg", members: 2700, newPosts: 0 },
];

const GroupsPage = () => {
  const [search, setSearch] = useState("");

  return (
    <div className="w3-theme-l5" style={{ minHeight: "100vh" }}>
      <Navbar />

      <div className="w3-container w3-content" style={{ maxWidth: "1200px", marginTop: "80px" }}>
        <div className="w3-row-padding">

          {/* Mis Grupos */}
          <div className="w3-col m6">
            <div className="w3-card w3-round w3-white">
              <div className="w3-container w3-padding-16 w3-theme-d2">
                <h3><i className="fa fa-group w3-margin-right"></i>Mis grupos</h3>
              </div>
              <ul style={{ margin: 0, padding: 0 }}>
                {MY_GROUPS.map((g) => (
                  <GroupCard key={g.id} group={g} variant="my-group" />
                ))}
              </ul>
              <div className="w3-container w3-padding-16">
                <button className="w3-button w3-block w3-theme-l1 w3-round">
                  <i className="fa fa-plus w3-margin-right"></i>Crear nuevo grupo
                </button>
              </div>
            </div>
          </div>

          {/* Grupos sugeridos + Buscar */}
          <div className="w3-col m6">
            <div className="w3-card w3-round w3-white">
              <div className="w3-container w3-padding-16 w3-theme-d1">
                <h3><i className="fa fa-star w3-margin-right"></i>Grupos sugeridos</h3>
              </div>
              <ul style={{ margin: 0, padding: 0 }}>
                {SUGGESTED_GROUPS.map((g) => (
                  <GroupCard key={g.id} group={g} variant="suggestion" />
                ))}
              </ul>
            </div>
            <br />

            {/* Buscar grupos */}
            <div className="w3-card w3-round w3-white">
              <div className="w3-container w3-padding-16">
                <h4><i className="fa fa-search w3-margin-right"></i>Buscar grupos</h4>
                <input
                  className="w3-input w3-border w3-round"
                  type="text"
                  placeholder="Nombre del grupo..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button className="w3-button w3-theme-d2 w3-margin-top w3-round">
                  <i className="fa fa-search w3-margin-right"></i>Buscar
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      <br />
      <Footer />
    </div>
  );
};

export default GroupsPage;