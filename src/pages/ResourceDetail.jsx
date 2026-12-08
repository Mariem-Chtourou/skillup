import { useEffect, useRef } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Heart,
  CheckCircle2,
  Bot,
  ExternalLink,
  Target,
  Lightbulb,
  CheckSquare,
  Square,
} from "lucide-react";
import { resourcesData } from "../data/resourcesData";

function ResourceDetail({
  favorites,
  completedResources,
  consulted = [],
  onConsultResource,
  onToggleFavorite,
  onToggleCompleteResource,
  onToggleSectionProgress,
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const lastConsultedId = useRef(null);

  const resource = resourcesData.find((item) => item.id === id);

  // Enregistre la consultation de la ressource et attribue +5 XP (une seule fois)
  useEffect(() => {
    if (!resource || lastConsultedId.current === resource.id) return;

    lastConsultedId.current = resource.id;
    onConsultResource(resource.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!resource) {
    return (
      <div className="empty-state">
        <h2 style={{ margin: "0 0 8px", color: "var(--navy-dark)" }}>
          Ressource introuvable
        </h2>
        <p style={{ margin: "0 0 18px", color: "var(--text-muted)" }}>
          Cette ressource n&apos;existe pas ou son identifiant est invalide.
        </p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => navigate("/ressources")}
        >
          <ArrowLeft size={16} /> Retour aux ressources
        </button>
      </div>
    );
  }

  const isFavorite = favorites.includes(resource.id);
  const isCompleted = completedResources.includes(resource.id);
  const consultedEntry = consulted.find((item) => item.resourceId === resource.id);
  const checkedSections = Array.isArray(consultedEntry?.checkedSections)
    ? consultedEntry.checkedSections
    : [];
  const progressPercent = isCompleted
    ? 100
    : consultedEntry?.progressPercent || 35;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => navigate("/ressources")}
        >
          <ArrowLeft size={15} /> Retour aux ressources
        </button>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            type="button"
            className={`btn btn-sm ${isFavorite ? "btn-danger-outline" : "btn-secondary"}`}
            onClick={() => onToggleFavorite(resource.id)}
          >
            <Heart size={15} fill={isFavorite ? "currentColor" : "none"} />
            {isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
          </button>

          <button
            type="button"
            className={`btn btn-sm ${isCompleted ? "btn-navy" : "btn-primary"}`}
            onClick={() => onToggleCompleteResource(resource.id)}
          >
            <CheckCircle2 size={15} />
            {isCompleted ? "Ressource terminée ✓" : "Marquer comme terminée"}
          </button>
        </div>
      </div>

      <section className="card resource-detail-hero">
        <img
          src={resource.image}
          alt={resource.title}
          style={{ width: "100%", borderRadius: "14px" }}
        />

        <div>
          <div
            style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
              marginBottom: "10px",
            }}
          >
            <span className="badge badge-violet">{resource.category}</span>
            <span
              className={`badge ${
                resource.level === "Beginner"
                  ? "badge-beginner"
                  : resource.level === "Intermediate"
                    ? "badge-intermediate"
                    : "badge-advanced"
              }`}
            >
              {resource.level}
            </span>
            <span className="badge badge-navy">
              <Clock size={12} /> {resource.durationLabel}
            </span>
            <span className={`badge ${isCompleted ? "badge-beginner" : "badge-violet"}`}>
              Progression : {progressPercent}%
            </span>
          </div>

          <h2 className="page-title" style={{ fontSize: "1.55rem" }}>
            {resource.title}
          </h2>
          <p
            style={{
              margin: "10px 0 14px",
              color: "var(--text-muted)",
              fontSize: "0.96rem",
            }}
          >
            {resource.shortDescription}
          </p>

          <div style={{ marginBottom: "14px" }}>
            <div className="progress-track" style={{ height: "8px" }}>
              <div
                className="progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <p
            style={{
              margin: "0 0 16px",
              fontSize: "0.84rem",
              fontWeight: 600,
              color: "var(--navy-dark)",
            }}
          >
            Source pédagogique : {resource.author}
          </p>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <Link
              to="/assistant"
              state={{
                initialPrompt: `Explique-moi les notions clés de la ressource "${resource.title}" avec un exemple pratique.`,
                resourceContext: resource.title,
              }}
              className="btn btn-primary btn-sm"
            >
              <Bot size={15} /> Poser une question à l&apos;Assistant IA
            </Link>

            {resource.officialDocUrl && (
              <a
                href={resource.officialDocUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                {resource.officialDocLabel} <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="card">
        <h3 className="section-title">
          <Target size={19} color="var(--violet)" /> Objectifs pédagogiques
        </h3>
        <ul style={{ margin: 0, paddingLeft: "20px", display: "grid", gap: "6px" }}>
          {resource.objectives.map((obj, index) => (
            <li key={index}>{obj}</li>
          ))}
        </ul>
      </section>

      {resource.sections.map((section, idx) => {
        const isSectionRead = isCompleted || checkedSections.includes(idx);
        return (
          <section key={idx} className="card">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: "12px",
              }}
            >
              <h3 className="section-title" style={{ margin: 0 }}>
                {section.heading}
              </h3>

              {onToggleSectionProgress && (
                <button
                  type="button"
                  className={`btn btn-sm ${
                    isSectionRead ? "btn-navy" : "btn-secondary"
                  }`}
                  onClick={() =>
                    onToggleSectionProgress(
                      resource.id,
                      idx,
                      resource.sections.length,
                    )
                  }
                >
                  {isSectionRead ? (
                    <>
                      <CheckSquare size={14} /> Chapitre lu
                    </>
                  ) : (
                    <>
                      <Square size={14} /> Marquer comme lu
                    </>
                  )}
                </button>
              )}
            </div>
            <p style={{ margin: 0, color: "var(--text-main)" }}>
              {section.content}
            </p>
            {section.code && (
              <pre className="code-block">
                <code>{section.code}</code>
              </pre>
            )}
          </section>
        );
      })}

      <section className="card highlight-lavender-card">
        <h3 className="section-title">
          <Lightbulb size={19} color="var(--violet)" /> Points essentiels à retenir
        </h3>
        <ul style={{ margin: 0, paddingLeft: "20px", display: "grid", gap: "6px" }}>
          {resource.keyTakeaways.map((point, idx) => (
            <li key={idx} style={{ fontWeight: 600 }}>
              {point}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default ResourceDetail;
