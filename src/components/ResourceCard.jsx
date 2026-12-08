import { Link } from "react-router-dom";
import { Heart, Clock, CheckCircle2, ArrowRight } from "lucide-react";

function getLevelBadgeClass(level) {
  if (level === "Beginner") return "badge-beginner";
  if (level === "Intermediate") return "badge-intermediate";
  return "badge-advanced";
}

function ResourceCard({
  resource,
  isFavorite,
  isCompleted,
  progressPercent = 0,
  onToggleFavorite,
}) {
  const effectiveProgress = isCompleted ? 100 : progressPercent;

  return (
    <article className="resource-card">
      <div className="resource-thumb-wrap">
        <img
          src={resource.image}
          alt={resource.title}
          className="resource-thumb"
        />

        {isCompleted ? (
          <span className="resource-done-pill">
            <CheckCircle2 size={13} /> Terminée
          </span>
        ) : effectiveProgress > 0 ? (
          <span className="resource-progress-pill">{effectiveProgress}% lu</span>
        ) : null}

        <button
          type="button"
          className={`resource-fav-btn ${isFavorite ? "is-fav" : ""}`}
          onClick={() => onToggleFavorite(resource.id)}
          aria-label={
            isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"
          }
          title={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
        >
          <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="resource-body">
        <div className="resource-meta">
          <span className="badge badge-violet">{resource.category}</span>
          <span className={`badge ${getLevelBadgeClass(resource.level)}`}>
            {resource.level}
          </span>
        </div>

        <h3 className="resource-title">{resource.title}</h3>
        <p className="resource-desc">{resource.shortDescription}</p>

        {effectiveProgress > 0 && (
          <div className="progress-track" style={{ height: "5px" }}>
            <div
              className="progress-fill"
              style={{ width: `${effectiveProgress}%` }}
            />
          </div>
        )}

        <div className="resource-footer">
          <span className="resource-duration">
            <Clock size={15} /> {resource.durationLabel}
          </span>

          <Link
            to={`/ressources/${resource.id}`}
            className="btn btn-navy btn-sm"
          >
            Consulter <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ResourceCard;
