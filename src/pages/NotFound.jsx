import { Link } from "react-router-dom";
import { Home, BookOpen } from "lucide-react";
import notFoundImg from "../assets/not-found.svg";

function NotFound() {
  return (
    <div
      className="card"
      style={{
        maxWidth: "560px",
        margin: "40px auto",
        textAlign: "center",
        padding: "40px 28px",
      }}
    >
      <img
        src={notFoundImg}
        alt="Page introuvable 404"
        style={{ width: "240px", margin: "0 auto 18px" }}
      />
      <h2 className="page-title" style={{ marginBottom: "8px" }}>
        Oups ! Page introuvable
      </h2>
      <p style={{ margin: "0 0 24px", color: "var(--text-muted)" }}>
        L&apos;URL demandée ne correspond à aucune page de SkillUp. Revenez au
        tableau de bord ou parcourez nos ressources.
      </p>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        <Link to="/" className="btn btn-primary">
          <Home size={16} /> Retour au Dashboard
        </Link>
        <Link to="/ressources" className="btn btn-secondary">
          <BookOpen size={16} /> Explorer les ressources
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
