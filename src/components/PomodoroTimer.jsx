import { Play, Pause, RotateCcw, Flame, Coffee, Volume2, VolumeX } from "lucide-react";

const MODES = {
  focus: {
    key: "focus",
    label: "Focus (25 min)",
    duration: 25 * 60,
    color: "#7566E8",
    description: "25 minutes de concentration intense sans distraction.",
  },
  shortBreak: {
    key: "shortBreak",
    label: "Pause courte (5 min)",
    duration: 5 * 60,
    color: "#16A34A",
    description: "5 minutes de pause rapide pour reposer votre esprit.",
  },
  longBreak: {
    key: "longBreak",
    label: "Pause longue (15 min)",
    duration: 15 * 60,
    color: "#2563EB",
    description: "15 minutes de pause longue après un cycle de 4 sessions Focus.",
  },
};

function formatTimer(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function PomodoroTimer({
  pomodoro,
  runtime,
  sessionNotice,
  soundEnabled,
  onToggleSound,
  onStart,
  onPause,
  onReset,
  onSelectMode,
}) {
  const mode = runtime?.mode || "focus";
  const secondsLeft = runtime?.secondsLeft ?? MODES.focus.duration;
  const isRunning = Boolean(runtime?.isRunning);
  const cycleProgress = runtime?.cycleProgress ?? 0;

  const currentMode = MODES[mode] || MODES.focus;
  const progressRatio =
    (currentMode.duration - secondsLeft) / currentMode.duration;
  const radius = 96;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progressRatio);

  return (
    <div className="pomodoro-grid">
      <section className="card pomodoro-card">
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "8px",
            flexWrap: "wrap",
            marginBottom: "14px",
          }}
        >
          {Object.values(MODES).map((item) => (
            <button
              key={item.key}
              type="button"
              className={`btn btn-sm ${
                mode === item.key ? "btn-navy" : "btn-secondary"
              }`}
              onClick={() => onSelectMode(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <span
            className="badge"
            style={{
              backgroundColor: "var(--lavender)",
              color: currentMode.color,
              fontSize: "0.82rem",
            }}
          >
            Session actuelle : {currentMode.label}
          </span>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onToggleSound}
            title={soundEnabled ? "Couper le signal sonore" : "Activer le signal sonore"}
            aria-label={soundEnabled ? "Couper le son" : "Activer le son"}
          >
            {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            {soundEnabled ? "Son activé" : "Muet"}
          </button>
        </div>

        <div className="pomodoro-ring-wrap">
          <svg
            width="230"
            height="230"
            style={{ position: "absolute", top: 0, left: 0, transform: "rotate(-90deg)" }}
          >
            <circle
              cx="115"
              cy="115"
              r={radius}
              stroke="var(--lavender)"
              strokeWidth="12"
              fill="none"
            />
            <circle
              cx="115"
              cy="115"
              r={radius}
              stroke={currentMode.color}
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{ transition: "stroke-dashoffset 0.5s linear" }}
            />
          </svg>
          <span className="pomodoro-time">{formatTimer(secondsLeft)}</span>
        </div>

        <p style={{ margin: "0 0 18px", color: "var(--text-muted)" }}>
          {currentMode.description}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <button
            type="button"
            className="btn btn-primary"
            onClick={onStart}
            disabled={isRunning}
          >
            <Play size={16} /> Start
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={onPause}
            disabled={!isRunning}
          >
            <Pause size={16} /> Pause
          </button>

          <button
            type="button"
            className="btn btn-navy"
            onClick={onReset}
          >
            <RotateCcw size={16} /> Reset
          </button>
        </div>

        {sessionNotice && (
          <div className="alert alert-success" style={{ marginTop: "18px" }}>
            {sessionNotice}
          </div>
        )}
      </section>

      <aside style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div className="card">
          <h3 className="section-title">
            <Flame size={19} color="var(--violet)" /> Suivi des sessions Focus
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "12px",
            }}
          >
            <div
              style={{
                padding: "14px",
                borderRadius: "12px",
                background: "var(--gray-light)",
              }}
            >
              <div className="stat-label">Sessions réalisées</div>
              <div className="stat-value" style={{ marginTop: "6px" }}>
                {pomodoro.completedSessions}
              </div>
            </div>
            <div
              style={{
                padding: "14px",
                borderRadius: "12px",
                background: "var(--gray-light)",
              }}
            >
              <div className="stat-label">Temps Focus total</div>
              <div className="stat-value" style={{ marginTop: "6px" }}>
                {pomodoro.totalFocusMinutes} min
              </div>
            </div>
          </div>

          <div style={{ marginTop: "16px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "0.84rem",
                fontWeight: 600,
                marginBottom: "8px",
              }}
            >
              <span>Progression avant Pause Longue (4 sessions)</span>
              <span>{cycleProgress} / 4</span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${(cycleProgress / 4) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="section-title">
            <Coffee size={19} color="var(--violet)" /> Méthode Pomodoro SkillUp
          </h3>
          <ul
            style={{
              margin: 0,
              paddingLeft: "18px",
              display: "grid",
              gap: "6px",
              color: "var(--text-muted)",
              fontSize: "0.89rem",
            }}
          >
            <li>25 minutes de travail concentré sur une notion précise.</li>
            <li>5 minutes de courte pause après chaque session Focus.</li>
            <li>15 minutes de pause longue automatiquement après 4 sessions.</li>
            <li>Chaque session Focus complète rapporte +15 XP et met à jour votre graphique hebdomadaire.</li>
            <li>Le minuteur reste actif même si vous changez de page ou d&apos;onglet.</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}

export default PomodoroTimer;
