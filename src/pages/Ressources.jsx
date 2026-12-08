import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  RotateCcw,
  BookOpen,
  Globe,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import ResourceCard from "../components/ResourceCard";
import {
  resourcesData,
  RESOURCE_CATEGORIES,
  RESOURCE_LEVELS,
} from "../data/resourcesData";
import { searchOpenLibraryBooks } from "../services/openLibraryService";

function Ressources({
  favorites,
  completedResources,
  consulted = [],
  onToggleFavorite,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "";

  const [activeTab, setActiveTab] = useState("catalog");
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  // États pour la recherche API Open Library (Axios)
  const [apiQuery, setApiQuery] = useState("react javascript");
  const [apiBooks, setApiBooks] = useState([]);
  const [apiLoading, setApiLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [apiSearchedOnce, setApiSearchedOnce] = useState(false);

  // Synchronise le champ local lorsque la recherche du Header change l'URL (?q=...)
  useEffect(() => {
    setSearchTerm(searchParams.get("q") || "");
  }, [searchParams]);

  const progressMap = Object.fromEntries(
    consulted.map((entry) => [entry.resourceId, entry.progressPercent || 0]),
  );

  const filteredResources = resourcesData
    .filter((res) => {
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        res.title.toLowerCase().includes(q) ||
        res.shortDescription.toLowerCase().includes(q) ||
        res.category.toLowerCase().includes(q);
      const matchesCategory =
        selectedCategory === "All" || res.category === selectedCategory;
      const matchesLevel =
        selectedLevel === "All" || res.level === selectedLevel;

      return matchesSearch && matchesCategory && matchesLevel;
    })
    .sort((a, b) => {
      if (sortBy === "duration-asc") return a.durationMinutes - b.durationMinutes;
      if (sortBy === "duration-desc") return b.durationMinutes - a.durationMinutes;
      if (sortBy === "alpha-asc") return a.title.localeCompare(b.title, "fr");
      if (sortBy === "alpha-desc") return b.title.localeCompare(a.title, "fr");
      return 0;
    });

  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setSelectedLevel("All");
    setSortBy("default");
    if (searchParams.has("q")) {
      setSearchParams({});
    }
  };

  const runOpenLibrarySearch = async (queryText) => {
    const clean = queryText.trim();
    if (!clean) return;
    setApiLoading(true);
    setApiError("");
    setApiSearchedOnce(true);

    try {
      const books = await searchOpenLibraryBooks(clean);
      setApiBooks(books);
    } catch (error) {
      setApiError(
        error.message ||
          "Erreur réseau lors du chargement des ouvrages depuis Open Library.",
      );
      setApiBooks([]);
    } finally {
      setApiLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === "openlibrary" && !apiSearchedOnce) {
      runOpenLibrarySearch(apiQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const handleApiSubmit = (e) => {
    e.preventDefault();
    runOpenLibrarySearch(apiQuery);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Bibliothèque de Ressources</h2>
          <p className="page-subtitle">
            Explorez {resourcesData.length} cours structurés dans{" "}
            {RESOURCE_CATEGORIES.length} thématiques ou interrogez l&apos;API
            publique Open Library.
          </p>
        </div>

        <div className="tabs-bar" style={{ marginBottom: 0 }}>
          <button
            type="button"
            className={`tab-btn ${activeTab === "catalog" ? "active" : ""}`}
            onClick={() => setActiveTab("catalog")}
          >
            <BookOpen size={16} /> Bibliothèque SkillUp
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "openlibrary" ? "active" : ""}`}
            onClick={() => setActiveTab("openlibrary")}
          >
            <Globe size={16} /> Livres Open Library (API)
          </button>
        </div>
      </div>

      {activeTab === "catalog" ? (
        <>
          <section className="card" style={{ marginBottom: "22px" }}>
            <div className="filters-bar" style={{ marginBottom: "12px" }}>
              <div className="form-group">
                <label htmlFor="res-search" className="form-label">
                  Rechercher
                </label>
                <div style={{ position: "relative" }}>
                  <Search
                    size={16}
                    style={{
                      position: "absolute",
                      left: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "var(--text-muted)",
                    }}
                  />
                  <input
                    id="res-search"
                    type="text"
                    className="form-control"
                    style={{ paddingLeft: "36px" }}
                    placeholder="Mot-clé (ex : Hooks, Python, OWASP...)"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="res-category" className="form-label">
                  Catégorie
                </label>
                <select
                  id="res-category"
                  className="form-control"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="All">Toutes les catégories</option>
                  {RESOURCE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="res-level" className="form-label">
                  Niveau
                </label>
                <select
                  id="res-level"
                  className="form-control"
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                >
                  <option value="All">Tous les niveaux</option>
                  {RESOURCE_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="res-sort" className="form-label">
                  Trier par
                </label>
                <select
                  id="res-sort"
                  className="form-control"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="default">Pertinence</option>
                  <option value="duration-asc">Durée croissante</option>
                  <option value="duration-desc">Durée décroissante</option>
                  <option value="alpha-asc">Alphabétique (A → Z)</option>
                  <option value="alpha-desc">Alphabétique (Z → A)</option>
                </select>
              </div>
            </div>

            <div className="category-pills-row">
              <button
                type="button"
                className={`category-pill ${selectedCategory === "All" ? "active" : ""}`}
                onClick={() => setSelectedCategory("All")}
              >
                Tout ({resourcesData.length})
              </button>
              {RESOURCE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`category-pill ${selectedCategory === cat ? "active" : ""}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "10px",
                marginTop: "12px",
              }}
            >
              <span
                style={{
                  fontSize: "0.86rem",
                  fontWeight: 600,
                  color: "var(--text-muted)",
                }}
              >
                {filteredResources.length} ressource(s) affichée(s)
              </span>
              {(searchTerm ||
                selectedCategory !== "All" ||
                selectedLevel !== "All" ||
                sortBy !== "default") && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleResetFilters}
                >
                  <RotateCcw size={14} /> Réinitialiser les filtres
                </button>
              )}
            </div>
          </section>

          {filteredResources.length === 0 ? (
            <div className="empty-state">
              <h3 style={{ margin: "0 0 8px", color: "var(--navy-dark)" }}>
                Aucune ressource ne correspond à votre recherche
              </h3>
              <p style={{ margin: "0 0 16px", color: "var(--text-muted)" }}>
                Essayez un autre mot-clé ou réinitialisez les filtres actifs.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleResetFilters}
              >
                Afficher toutes les ressources
              </button>
            </div>
          ) : (
            <div className="resources-grid">
              {filteredResources.map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  isFavorite={favorites.includes(resource.id)}
                  isCompleted={completedResources.includes(resource.id)}
                  progressPercent={progressMap[resource.id] || 0}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>
          )}
        </>
      ) : (
        <section className="card">
          <h3 className="section-title">
            <Globe size={19} color="var(--violet)" /> Recherche d&apos;ouvrages
            externes via Open Library API (Axios)
          </h3>

          <form
            onSubmit={handleApiSubmit}
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginBottom: "14px",
            }}
          >
            <input
              type="text"
              className="form-control"
              style={{ flex: 1, minWidth: "220px" }}
              placeholder="Rechercher un livre technique (ex : React, Python, Algorithms)..."
              value={apiQuery}
              onChange={(e) => setApiQuery(e.target.value)}
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={apiLoading || !apiQuery.trim()}
            >
              {apiLoading ? "Recherche..." : "Rechercher"}
            </button>
          </form>

          <div
            style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
              marginBottom: "20px",
            }}
          >
            {["React", "JavaScript", "Python", "Java", "Cybersecurity", "Data Science"].map(
              (topic) => (
                <button
                  key={topic}
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setApiQuery(topic);
                    runOpenLibrarySearch(topic);
                  }}
                >
                  {topic}
                </button>
              ),
            )}
          </div>

          {apiLoading && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "12px",
                padding: "40px 0",
              }}
            >
              <div className="spinner" />
              <span style={{ fontWeight: 600, color: "var(--text-muted)" }}>
                Chargement des ouvrages depuis Open Library...
              </span>
            </div>
          )}

          {!apiLoading && apiError && (
            <div className="alert alert-error">
              <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <AlertCircle size={18} /> {apiError}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => runOpenLibrarySearch(apiQuery)}
              >
                Réessayer
              </button>
            </div>
          )}

          {!apiLoading && !apiError && apiBooks.length === 0 && apiSearchedOnce && (
            <div className="empty-state">
              <p style={{ margin: 0, color: "var(--text-muted)" }}>
                Aucun livre trouvé sur Open Library pour « {apiQuery} ».
              </p>
            </div>
          )}

          {!apiLoading && !apiError && apiBooks.length > 0 && (
            <div className="resources-grid">
              {apiBooks.map((book) => (
                <article key={book.key} className="resource-card">
                  <div
                    className="resource-thumb-wrap"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "var(--navy-dark)",
                    }}
                  >
                    {book.coverUrl ? (
                      <img
                        src={book.coverUrl}
                        alt={book.title}
                        className="resource-thumb"
                        style={{ objectFit: "contain", padding: "10px" }}
                      />
                    ) : (
                      <BookOpen size={46} color="#EEEAFE" />
                    )}
                  </div>
                  <div className="resource-body">
                    <div className="resource-meta">
                      <span className="badge badge-violet">Open Library</span>
                      <span className="badge badge-navy">{book.year}</span>
                    </div>
                    <h4 className="resource-title">{book.title}</h4>
                    <p className="resource-desc">Auteur : {book.author}</p>
                    <div className="resource-footer">
                      <span className="resource-duration">Fiche externe</span>
                      <a
                        href={book.openLibraryUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-navy btn-sm"
                      >
                        Voir sur Open Library <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default Ressources;
