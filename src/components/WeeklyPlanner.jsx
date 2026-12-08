import { useState } from "react";
import { Plus, Pencil, Trash2, Check, X, Clock, CalendarDays } from "lucide-react";
import { RESOURCE_CATEGORIES } from "../data/resourcesData";

const DAYS = [
  "Lundi",
  "Mardi",
  "Mercredi",
  "Jeudi",
  "Vendredi",
  "Samedi",
  "Dimanche",
];

const INITIAL_FORM = {
  matiere: "React",
  jour: "Lundi",
  heure: "18:00",
  dureeMinutes: 45,
  objectif: "",
};

function WeeklyPlanner({
  sessions,
  onAddSession,
  onUpdateSession,
  onDeleteSession,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);

  const totalPlannedMinutes = sessions.reduce(
    (sum, s) => sum + (Number(s.dureeMinutes) || 0),
    0,
  );
  const plannedHours = Math.floor(totalPlannedMinutes / 60);
  const plannedMins = totalPlannedMinutes % 60;

  const validate = (data) => {
    const nextErrors = {};
    if (!data.matiere.trim()) {
      nextErrors.matiere = "Choisissez ou saisissez une matière.";
    }
    if (!DAYS.includes(data.jour)) {
      nextErrors.jour = "Sélectionnez un jour valide.";
    }
    if (!data.heure) {
      nextErrors.heure = "Définissez une heure de début.";
    }
    if (!data.dureeMinutes || Number(data.dureeMinutes) < 10) {
      nextErrors.dureeMinutes = "La durée doit être d'au moins 10 minutes.";
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const payload = {
      matiere: formData.matiere.trim(),
      jour: formData.jour,
      heure: formData.heure,
      dureeMinutes: Number(formData.dureeMinutes),
      objectif: formData.objectif.trim(),
    };

    if (editingId !== null) {
      onUpdateSession(editingId, payload);
      setEditingId(null);
    } else {
      onAddSession(payload);
    }

    setFormData(INITIAL_FORM);
    setErrors({});
  };

  const handleEdit = (session) => {
    setEditingId(session.id);
    setFormData({
      matiere: session.matiere,
      jour: session.jour,
      heure: session.heure,
      dureeMinutes: session.dureeMinutes,
      objectif: session.objectif || "",
    });
    setErrors({});
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(INITIAL_FORM);
    setErrors({});
  };

  const handleDelete = (sessionId) => {
    if (editingId === sessionId) {
      handleCancelEdit();
    }
    onDeleteSession(sessionId);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <form className="card" onSubmit={handleSubmit} noValidate>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "10px",
            marginBottom: "14px",
          }}
        >
          <h3 className="section-title" style={{ margin: 0 }}>
            <CalendarDays size={19} color="var(--violet)" />{" "}
            {editingId ? "Modifier la séance" : "Planifier une séance d'apprentissage"}
          </h3>
          <span className="badge badge-violet">
            {sessions.length} séance(s) • {plannedHours}h {plannedMins}m / semaine
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
            gap: "12px",
            alignItems: "start",
          }}
        >
          <div className="form-group">
            <label htmlFor="plan-matiere" className="form-label">
              Matière *
            </label>
            <select
              id="plan-matiere"
              name="matiere"
              className="form-control"
              value={formData.matiere}
              onChange={handleChange}
            >
              {RESOURCE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.matiere && <p className="form-error">{errors.matiere}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="plan-jour" className="form-label">
              Jour *
            </label>
            <select
              id="plan-jour"
              name="jour"
              className="form-control"
              value={formData.jour}
              onChange={handleChange}
            >
              {DAYS.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="plan-heure" className="form-label">
              Heure *
            </label>
            <input
              id="plan-heure"
              name="heure"
              type="time"
              className={`form-control ${errors.heure ? "is-invalid" : ""}`}
              value={formData.heure}
              onChange={handleChange}
            />
            {errors.heure && <p className="form-error">{errors.heure}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="plan-duree" className="form-label">
              Durée (min) *
            </label>
            <input
              id="plan-duree"
              name="dureeMinutes"
              type="number"
              min="10"
              max="300"
              className={`form-control ${errors.dureeMinutes ? "is-invalid" : ""}`}
              value={formData.dureeMinutes}
              onChange={handleChange}
            />
            {errors.dureeMinutes && (
              <p className="form-error">{errors.dureeMinutes}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="plan-objectif" className="form-label">
              Objectif (facultatif)
            </label>
            <input
              id="plan-objectif"
              name="objectif"
              type="text"
              className="form-control"
              placeholder="Ex : Chapitre 6 Axios"
              value={formData.objectif}
              onChange={handleChange}
            />
          </div>
        </div>

        <div style={{ display: "flex", gap: "10px", marginTop: "14px", flexWrap: "wrap" }}>
          <button type="submit" className="btn btn-primary">
            {editingId ? (
              <>
                <Check size={16} /> Enregistrer la séance
              </>
            ) : (
              <>
                <Plus size={16} /> Ajouter au planning
              </>
            )}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCancelEdit}
            >
              <X size={16} /> Annuler
            </button>
          )}
        </div>
      </form>

      <div className="planner-grid">
        {DAYS.map((day) => {
          const daySessions = sessions
            .filter((s) => s.jour === day)
            .sort((a, b) => a.heure.localeCompare(b.heure));

          return (
            <div key={day} className="planner-day-card">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingBottom: "8px",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <strong style={{ color: "var(--navy-dark)" }}>{day}</strong>
                <span className="badge badge-navy">{daySessions.length}</span>
              </div>

              {daySessions.length === 0 ? (
                <p
                  style={{
                    margin: "8px 0",
                    fontSize: "0.83rem",
                    color: "var(--text-muted)",
                  }}
                >
                  Aucune séance prévue
                </p>
              ) : (
                daySessions.map((session) => (
                  <div key={session.id} className="planner-session">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: "6px",
                      }}
                    >
                      <strong
                        style={{
                          fontSize: "0.88rem",
                          color: "var(--navy-dark)",
                        }}
                      >
                        {session.matiere}
                      </strong>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <button
                          type="button"
                          className="btn-ghost"
                          style={{ padding: "2px 5px" }}
                          onClick={() => handleEdit(session)}
                          aria-label={`Modifier séance ${session.matiere}`}
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          type="button"
                          className="btn-ghost"
                          style={{ padding: "2px 5px", color: "var(--danger)" }}
                          onClick={() => handleDelete(session.id)}
                          aria-label={`Supprimer séance ${session.matiere}`}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "5px",
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        color: "var(--violet)",
                        marginTop: "4px",
                      }}
                    >
                      <Clock size={12} /> {session.heure} • {session.dureeMinutes} min
                    </div>

                    {session.objectif && (
                      <p
                        style={{
                          margin: "5px 0 0",
                          fontSize: "0.78rem",
                          color: "var(--text-main)",
                        }}
                      >
                        {session.objectif}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default WeeklyPlanner;
