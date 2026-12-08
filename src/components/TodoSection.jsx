import { useState } from "react";
import { Plus, Pencil, Trash2, Check, X, Calendar, Search } from "lucide-react";

const PRIORITIES = ["Low", "Medium", "High"];

const STATUS_FILTERS = [
  { id: "All", label: "Toutes" },
  { id: "Pending", label: "En cours" },
  { id: "Completed", label: "Terminées" },
];

const INITIAL_FORM = {
  titre: "",
  description: "",
  dateLimite: "",
  priorite: "Medium",
};

function getPriorityBadgeClass(priorite) {
  if (priorite === "High") return "badge-advanced";
  if (priorite === "Medium") return "badge-intermediate";
  return "badge-beginner";
}

function TodoSection({ tasks, onAddTask, onUpdateTask, onToggleTask, onDeleteTask }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const todayKey = new Date().toISOString().slice(0, 10);

  const validate = (data) => {
    const nextErrors = {};
    if (!data.titre.trim()) {
      nextErrors.titre = "Le titre de la tâche est obligatoire.";
    } else if (data.titre.trim().length < 2) {
      nextErrors.titre = "Le titre doit contenir au moins 2 caractères.";
    }
    if (!PRIORITIES.includes(data.priorite)) {
      nextErrors.priorite = "Choisissez une priorité valide.";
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

    const cleanPayload = {
      titre: formData.titre.trim(),
      description: formData.description.trim(),
      dateLimite: formData.dateLimite,
      priorite: formData.priorite,
    };

    if (editingId !== null) {
      onUpdateTask(editingId, cleanPayload);
      setEditingId(null);
    } else {
      onAddTask(cleanPayload);
    }
    setFormData(INITIAL_FORM);
    setErrors({});
  };

  const handleStartEdit = (task) => {
    setEditingId(task.id);
    setFormData({
      titre: task.titre,
      description: task.description || "",
      dateLimite: task.dateLimite || "",
      priorite: task.priorite || "Medium",
    });
    setErrors({});
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setFormData(INITIAL_FORM);
    setErrors({});
  };

  const handleDelete = (taskId) => {
    if (editingId === taskId) {
      handleCancelEdit();
    }
    onDeleteTask(taskId);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Pending" && task.estTerminee) return false;
    if (filter === "Completed" && !task.estTerminee) return false;
    if (priorityFilter !== "All" && task.priorite !== priorityFilter) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.trim().toLowerCase();
      const matchTitle = task.titre.toLowerCase().includes(q);
      const matchDesc = (task.description || "").toLowerCase().includes(q);
      if (!matchTitle && !matchDesc) return false;
    }
    return true;
  });

  const completedCount = tasks.filter((t) => t.estTerminee).length;
  const remainingCount = tasks.length - completedCount;
  const progressPct =
    tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div className="todo-layout">
      {/* Formulaire contrôlé avec validation */}
      <form className="card" onSubmit={handleSubmit} noValidate>
        <h3 className="section-title">
          {editingId !== null ? "Modifier la tâche" : "Nouvelle tâche de révision"}
        </h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div className="form-group">
            <label htmlFor="todo-titre" className="form-label">
              Titre *
            </label>
            <input
              id="todo-titre"
              name="titre"
              type="text"
              className={`form-control ${errors.titre ? "is-invalid" : ""}`}
              placeholder="Ex : Réviser les formulaires contrôlés React"
              value={formData.titre}
              onChange={handleChange}
            />
            {errors.titre && <p className="form-error">{errors.titre}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="todo-description" className="form-label">
              Description (facultative)
            </label>
            <textarea
              id="todo-description"
              name="description"
              rows={3}
              className="form-control"
              placeholder="Détails, chapitres ou exercices à faire..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label htmlFor="todo-date" className="form-label">
                Date limite
              </label>
              <input
                id="todo-date"
                name="dateLimite"
                type="date"
                className="form-control"
                value={formData.dateLimite}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="todo-priorite" className="form-label">
                Priorité *
              </label>
              <select
                id="todo-priorite"
                name="priorite"
                className="form-control"
                value={formData.priorite}
                onChange={handleChange}
              >
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
              {editingId !== null ? (
                <>
                  <Check size={16} /> Enregistrer
                </>
              ) : (
                <>
                  <Plus size={16} /> Ajouter la tâche
                </>
              )}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCancelEdit}
              >
                <X size={16} /> Annuler
              </button>
            )}
          </div>
        </div>
      </form>

      {/* Liste & Filtres */}
      <div className="card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "14px",
          }}
        >
          <div>
            <h3 className="section-title" style={{ margin: 0 }}>
              Mes tâches ({tasks.length})
            </h3>
            <p
              style={{
                margin: "4px 0 0",
                fontSize: "0.84rem",
                color: "var(--text-muted)",
              }}
            >
              <strong>{remainingCount}</strong> restante(s) •{" "}
              <strong>{completedCount}</strong> terminée(s) (+10 XP à la
              première validation)
            </p>
          </div>

          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {STATUS_FILTERS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`btn btn-sm ${
                  filter === tab.id ? "btn-navy" : "btn-secondary"
                }`}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="todo-subfilters">
          <div style={{ position: "relative", flex: 1, minWidth: "180px" }}>
            <Search
              size={15}
              style={{
                position: "absolute",
                left: "11px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--text-muted)",
              }}
            />
            <input
              type="text"
              className="form-control"
              style={{ paddingLeft: "34px", paddingTop: "8px", paddingBottom: "8px" }}
              placeholder="Filtrer par mot-clé..."
              aria-label="Filtrer les tâches"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="form-control"
            style={{ width: "auto", minWidth: "160px", paddingTop: "8px", paddingBottom: "8px" }}
            aria-label="Filtrer par priorité"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="All">Toutes priorités</option>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                Priorité {p}
              </option>
            ))}
          </select>
        </div>

        <div className="progress-track" style={{ marginBottom: "18px", height: "8px" }}>
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        {filteredTasks.length === 0 ? (
          <div className="empty-state" style={{ padding: "28px 16px" }}>
            <p style={{ margin: 0, color: "var(--text-muted)" }}>
              {tasks.length === 0
                ? "Aucune tâche enregistrée. Ajoutez votre première tâche à gauche !"
                : "Aucune tâche ne correspond aux filtres sélectionnés."}
            </p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {filteredTasks.map((task) => {
              const isOverdue =
                !task.estTerminee && task.dateLimite && task.dateLimite < todayKey;
              const isDueToday =
                !task.estTerminee && task.dateLimite && task.dateLimite === todayKey;

              return (
                <div
                  key={task.id}
                  className={`todo-item ${task.estTerminee ? "completed" : ""}`}
                >
                  <div style={{ display: "flex", gap: "12px", flex: 1, minWidth: 0 }}>
                    <input
                      type="checkbox"
                      checked={task.estTerminee}
                      onChange={() => onToggleTask(task.id)}
                      aria-label={`Marquer "${task.titre}" comme terminée`}
                      style={{
                        width: "19px",
                        height: "19px",
                        marginTop: "3px",
                        accentColor: "var(--violet)",
                        cursor: "pointer",
                        flexShrink: 0,
                      }}
                    />

                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          flexWrap: "wrap",
                          marginBottom: "4px",
                        }}
                      >
                        <p className="todo-item-title">{task.titre}</p>
                        <span
                          className={`badge ${getPriorityBadgeClass(task.priorite)}`}
                        >
                          {task.priorite}
                        </span>
                        {task.estTerminee && (
                          <span className="badge badge-beginner">Terminée</span>
                        )}
                        {isOverdue && (
                          <span className="badge badge-advanced">En retard</span>
                        )}
                        {isDueToday && (
                          <span className="badge badge-xp">Pour aujourd&apos;hui</span>
                        )}
                      </div>

                      {task.description && (
                        <p
                          style={{
                            margin: "0 0 6px",
                            fontSize: "0.85rem",
                            color: "var(--text-muted)",
                          }}
                        >
                          {task.description}
                        </p>
                      )}

                      {task.dateLimite && (
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "5px",
                            fontSize: "0.78rem",
                            color: isOverdue ? "var(--danger)" : "var(--text-muted)",
                            fontWeight: 600,
                          }}
                        >
                          <Calendar size={13} /> Échéance : {task.dateLimite}
                        </span>
                      )}
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "6px", flexShrink: 0 }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleStartEdit(task)}
                      aria-label={`Modifier "${task.titre}"`}
                      title="Modifier"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger-outline btn-sm"
                      onClick={() => handleDelete(task.id)}
                      aria-label={`Supprimer "${task.titre}"`}
                      title="Supprimer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default TodoSection;
