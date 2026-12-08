import {
  Award,
  Flame,
  Footprints,
  BookMarked,
  Lock,
  CheckCheck,
  Layers,
} from "lucide-react";

const BADGE_ICONS = {
  "first-step": Footprints,
  "focus-master": Flame,
  "quiz-champion": Award,
  bookworm: BookMarked,
  "task-sprinter": CheckCheck,
  polyvalent: Layers,
};

function BadgeList({ badges }) {
  return (
    <div className="badges-grid">
      {badges.map((badge) => {
        const Icon = BADGE_ICONS[badge.id] || Award;
        const pct = Math.round((badge.progress / badge.target) * 100);

        return (
          <div
            key={badge.id}
            className={`badge-card ${badge.unlocked ? "unlocked" : "locked"}`}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div
                className="stat-icon"
                style={{
                  backgroundColor: badge.unlocked ? "var(--violet)" : "var(--border)",
                  color: badge.unlocked ? "#ffffff" : "var(--text-muted)",
                }}
              >
                {badge.unlocked ? <Icon size={20} /> : <Lock size={18} />}
              </div>
              <span
                className={`badge ${
                  badge.unlocked ? "badge-beginner" : "badge-navy"
                }`}
              >
                {badge.unlocked ? "Débloqué" : "Verrouillé"}
              </span>
            </div>

            <h4 style={{ margin: "6px 0 0", color: "var(--navy-dark)" }}>
              {badge.name}
            </h4>
            <p
              style={{
                margin: 0,
                fontSize: "0.83rem",
                color: "var(--text-muted)",
              }}
            >
              {badge.description}
            </p>

            <div style={{ marginTop: "auto", paddingTop: "8px" }}>
              <div className="progress-track" style={{ height: "7px" }}>
                <div
                  className="progress-fill"
                  style={{ width: `${Math.min(pct, 100)}%` }}
                />
              </div>
              <span
                style={{
                  display: "block",
                  marginTop: "6px",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: "var(--text-muted)",
                }}
              >
                {badge.conditionLabel}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default BadgeList;
