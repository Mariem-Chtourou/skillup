import { useState, useEffect } from "react";
import { Save, RotateCcw, Award, Zap, CheckCircle2, Moon, Sun, AlertTriangle } from "lucide-react";
import BadgeList from "../components/BadgeList";
import { AVATAR_OPTIONS } from "../data/initialData";
import { RESOURCE_LEVELS } from "../data/resourcesData";
import { QUIZ_CATEGORIES } from "../data/quizzesData";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Profil({
  profile,
  onSaveProfile,
  levelInfo,
  badges,
  statsSummary,
  theme,
  onToggleTheme,
  onResetDemoData,
}) {
  const [formData, setFormData] = useState(profile);
  const [errors, setErrors] = useState({});
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setFormData(profile);
  }, [profile]);

  const validate = (data) => {
    const nextErrors = {};
    if (!data.nom.trim()) {
      nextErrors.nom = "Le nom complet est obligatoire.";
    } else if (data.nom.trim().length < 2) {
      nextErrors.nom = "Le nom doit contenir au moins 2 caractères.";
    }

    if (!data.email.trim()) {
      nextErrors.email = "L'adresse e-mail est obligatoire.";
    } else if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = "Saisissez une adresse e-mail valide.";
    }

    if (!data.filiere.trim()) {
      nextErrors.filiere = "Indiquez votre filière ou formation.";
    }

    const goal = Number(data.weeklyGoalHours);
    if (!goal || goal < 1 || goal > 60) {
      nextErrors.weeklyGoalHours =
        "L'objectif hebdomadaire doit être compris entre 1 et 60 heures.";
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setSavedNotice(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSavedNotice(false);
      return;
    }

    onSaveProfile({
      ...formData,
      nom: formData.nom.trim(),
      email: formData.email.trim(),
      filiere: formData.filiere.trim(),
      weeklyGoalHours: Number(formData.weeklyGoalHours),
    });
    setSavedNotice(true);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h2 className="page-title">Profil & Gamification</h2>
          <p className="page-subtitle">
            Personnalisez vos informations, préférences d&apos;apprentissage et
            suivez vos badges débloqués.
          </p>
        </div>
      </div>

      <div className="profile-grid">
        {/* Formulaire contrôlé */}
        <form className="card" onSubmit={handleSubmit} noValidate>
          <h3 className="section-title">Informations & Préférences</h3>

          {savedNotice && (
            <div className="alert alert-success" style={{ marginBottom: "16px" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <CheckCircle2 size={17} /> Profil et préférences sauvegardés dans localStorage !
              </span>
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <div className="form-group">
              <span className="form-label">Choisir un avatar</span>
              <div className="avatar-picker">
                {AVATAR_OPTIONS.map((av) => (
                  <button
                    key={av.id}
                    type="button"
                    className={`avatar-choice ${
                      formData.avatar === av.src ? "selected" : ""
                    }`}
                    onClick={() => {
                      setFormData((prev) => ({ ...prev, avatar: av.src }));
                      setSavedNotice(false);
                    }}
                    title={av.label}
                  >
                    <img src={av.src} alt={av.label} />
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="prof-nom" className="form-label">
                Nom complet *
              </label>
              <input
                id="prof-nom"
                name="nom"
                type="text"
                className={`form-control ${errors.nom ? "is-invalid" : ""}`}
                value={formData.nom}
                onChange={handleChange}
              />
              {errors.nom && <p className="form-error">{errors.nom}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="prof-email" className="form-label">
                Adresse e-mail *
              </label>
              <input
                id="prof-email"
                name="email"
                type="email"
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="prof-filiere" className="form-label">
                  Filière / Parcours *
                </label>
                <input
                  id="prof-filiere"
                  name="filiere"
                  type="text"
                  className={`form-control ${errors.filiere ? "is-invalid" : ""}`}
                  value={formData.filiere}
                  onChange={handleChange}
                />
                {errors.filiere && (
                  <p className="form-error">{errors.filiere}</p>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="prof-goal" className="form-label">
                  Objectif hebdo (heures) *
                </label>
                <input
                  id="prof-goal"
                  name="weeklyGoalHours"
                  type="number"
                  min="1"
                  max="60"
                  className={`form-control ${
                    errors.weeklyGoalHours ? "is-invalid" : ""
                  }`}
                  value={formData.weeklyGoalHours}
                  onChange={handleChange}
                />
                {errors.weeklyGoalHours && (
                  <p className="form-error">{errors.weeklyGoalHours}</p>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="prof-level" className="form-label">
                Niveau préféré des ressources
              </label>
              <select
                id="prof-level"
                name="preferredLevel"
                className="form-control"
                value={formData.preferredLevel}
                onChange={handleChange}
              >
                {RESOURCE_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              <input
                type="checkbox"
                name="defaultBeginnerAI"
                checked={formData.defaultBeginnerAI}
                onChange={handleChange}
                style={{ width: "17px", height: "17px", accentColor: "var(--violet)" }}
              />
              Activer « Explain Like I&apos;m a Beginner » par défaut dans l&apos;Assistant IA
            </label>

            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              <input
                type="checkbox"
                name="notificationsEnabled"
                checked={formData.notificationsEnabled}
                onChange={handleChange}
                style={{ width: "17px", height: "17px", accentColor: "var(--violet)" }}
              />
              Afficher le badge des notifications dans l&apos;en-tête
            </label>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "10px",
                padding: "10px 12px",
                borderRadius: "10px",
                background: "var(--gray-light)",
              }}
            >
              <span style={{ fontWeight: 600, fontSize: "0.88rem" }}>
                Apparence de l&apos;interface ({theme === "dark" ? "Mode sombre" : "Mode clair"})
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={onToggleTheme}
              >
                {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
                {theme === "dark" ? "Passer en clair" : "Passer en sombre"}
              </button>
            </div>

            <button type="submit" className="btn btn-primary">
              <Save size={16} /> Enregistrer les modifications
            </button>
          </div>
        </form>

        {/* Carte Niveau, XP & Statistiques */}
        <aside style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <section
            className="card"
            style={{
              background: "linear-gradient(135deg, var(--navy-brand) 0%, var(--navy-mid) 100%)",
              color: "#ffffff",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "18px" }}>
              <img
                src={profile.avatar}
                alt={profile.nom}
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "50%",
                  border: "3px solid var(--violet)",
                  background: "#fff",
                }}
              />
              <div style={{ minWidth: 0 }}>
                <h3 style={{ margin: "0 0 4px", fontSize: "1.25rem", color: "#ffffff" }}>
                  {profile.nom}
                </h3>
                <p style={{ margin: "0 0 6px", color: "#cbd5e1", fontSize: "0.88rem", wordBreak: "break-word" }}>
                  {profile.filiere} • {profile.email}
                </p>
                <span className="badge badge-xp">
                  <Zap size={13} /> Niveau {levelInfo.level} — {levelInfo.rank}
                </span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "0.86rem",
                marginBottom: "8px",
              }}
            >
              <span>Total : {levelInfo.totalXp} XP</span>
              <span>
                {levelInfo.currentLevelXp} / {levelInfo.xpPerLevel} XP (Niv.{" "}
                {levelInfo.level + 1})
              </span>
            </div>
            <div className="progress-track" style={{ background: "rgba(255,255,255,0.16)" }}>
              <div
                className="progress-fill"
                style={{ width: `${levelInfo.progressPercent}%` }}
              />
            </div>

            <p
              style={{
                margin: "12px 0 0",
                fontSize: "0.8rem",
                color: "#cbd5e1",
              }}
            >
              Barème XP : Ressource (+5 XP) • Tâche (+10 XP) • Pomodoro (+15 XP)
              • Quiz réussi (+20 XP)
            </p>
          </section>

          <section className="card">
            <h3 className="section-title">Statistiques d&apos;apprentissage</h3>
            <div className="form-row-2">
              <div className="activity-row">
                <span>Ressources consultées</span>
                <strong>{statsSummary.consultedCount}</strong>
              </div>
              <div className="activity-row">
                <span>Ressources terminées</span>
                <strong>{statsSummary.completedResourcesCount}</strong>
              </div>
              <div className="activity-row">
                <span>Favoris</span>
                <strong>{statsSummary.favoritesCount}</strong>
              </div>
              <div className="activity-row">
                <span>Tâches terminées</span>
                <strong>{statsSummary.completedTasksCount}</strong>
              </div>
              <div className="activity-row">
                <span>Sessions Pomodoro</span>
                <strong>{statsSummary.pomodoroSessions}</strong>
              </div>
              <div className="activity-row">
                <span>Quiz validés</span>
                <strong>
                  {statsSummary.passedQuizzesCount} / {QUIZ_CATEGORIES.length}
                </strong>
              </div>
            </div>

            <div style={{ marginTop: "16px", paddingTop: "14px", borderTop: "1px solid var(--border)" }}>
              {!confirmReset ? (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setConfirmReset(true)}
                >
                  <RotateCcw size={14} /> Réinitialiser les données initiales
                </button>
              ) : (
                <div className="alert alert-warning" style={{ flexWrap: "wrap" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                    <AlertTriangle size={16} /> Restaurer les données de démonstration ?
                  </span>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      type="button"
                      className="btn btn-danger-outline btn-sm"
                      onClick={() => {
                        onResetDemoData();
                        setConfirmReset(false);
                      }}
                    >
                      Confirmer
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setConfirmReset(false)}
                    >
                      Annuler
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </aside>
      </div>

      {/* Section Badges */}
      <section className="card">
        <h3 className="section-title">
          <Award size={20} color="var(--violet)" /> Badges obtenus (
          {badges.filter((b) => b.unlocked).length} / {badges.length})
        </h3>
        <BadgeList badges={badges} />
      </section>
    </div>
  );
}

export default Profil;
