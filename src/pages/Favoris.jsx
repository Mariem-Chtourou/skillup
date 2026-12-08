import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, BookOpen } from "lucide-react";
import ResourceCard from "../components/ResourceCard";
import { resourcesData, RESOURCE_CATEGORIES } from "../data/resourcesData";
import emptyFavoritesImg from "../assets/empty-favorites.svg";

function Favoris({
  favorites,
  completedResources,
  consulted = [],
  onToggleFavorite,
}) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const favoriteResources = resourcesData.filter((res) =>
    favorites.includes(res.id),
  );

  const displayedFavorites = favoriteResources.filter(
    (res) => selectedCategory === "All" || res.category === selectedCategory,
  );

  const progressMap = Object.fromEntries(
    consulted.map((entry) => [entry.resourceId, entry.progressPercent || 0]),
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Mes Ressources Favorites</h2>
          <p className="page-subtitle">
            Retrouvez rapidement vos cours sauvegardés (persistance locale
            automatique).
          </p>
        </div>

        <span
          className="badge badge-violet"
          style={{ fontSize: "0.9rem", padding: "8px 14px" }}
        >
          <Heart size={15} fill="currentColor" /> {favoriteResources.length}{" "}
          favori(s)
        </span>
      </div>

      {favoriteResources.length > 0 && (
        <section
          className="card"
          style={{
            marginBottom: "22px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
            <label htmlFor="fav-cat-filter" className="form-label">
              Filtrer par catégorie :
            </label>
            <select
              id="fav-cat-filter"
              className="form-control"
              style={{ width: "auto", minWidth: "220px" }}
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="All">Toutes ({favoriteResources.length})</option>
              {RESOURCE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <span
            style={{
              fontSize: "0.85rem",
              color: "var(--text-muted)",
              fontWeight: 600,
            }}
          >
            Retirer un favori ne supprime jamais le cours de la bibliothèque.
          </span>
        </section>
      )}

      {favoriteResources.length === 0 ? (
        <div className="empty-state">
          <img src={emptyFavoritesImg} alt="Aucun favori enregistré" />
          <h3 style={{ margin: "0 0 8px", color: "var(--navy-dark)" }}>
            Votre liste de favoris est vide
          </h3>
          <p style={{ margin: "0 0 18px", color: "var(--text-muted)" }}>
            Cliquez sur le cœur d&apos;une ressource pour la sauvegarder ici et
            y accéder en un clic.
          </p>
          <Link to="/ressources" className="btn btn-primary">
            <BookOpen size={16} /> Explorer la bibliothèque
          </Link>
        </div>
      ) : displayedFavorites.length === 0 ? (
        <div className="empty-state">
          <h3 style={{ margin: "0 0 8px", color: "var(--navy-dark)" }}>
            Aucun favori dans la catégorie « {selectedCategory} »
          </h3>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSelectedCategory("All")}
          >
            Voir tous les favoris
          </button>
        </div>
      ) : (
        <div className="resources-grid">
          {displayedFavorites.map((resource) => (
            <ResourceCard
              key={resource.id}
              resource={resource}
              isFavorite={true}
              isCompleted={completedResources.includes(resource.id)}
              progressPercent={progressMap[resource.id] || 0}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favoris;
