import { Link } from "react-router-dom";
import {
  BookOpen,
  Heart,
  CheckCircle2,
  Clock,
  Zap,
  Calendar,
  ArrowRight,
  Timer,
  TrendingUp,
  Activity,
  Award,
  Sparkles,
  Target,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import StatCard from "../components/StatCard";
import { resourcesData } from "../data/resourcesData";
import { QUIZ_CATEGORIES } from "../data/quizzesData";
import { getDateKey } from "../data/initialData";
import welcomeIllustration from "../assets/welcome-illustration.svg";

function formatDuration(minutes) {
  const safeMin = Math.max(0, Number(minutes) || 0);
  const hours = Math.floor(safeMin / 60);
  const mins = safeMin % 60;
  if (hours === 0) return `${mins} min`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour >= 18 || hour < 5) return "Bonsoir";
  return "Bonjour";
}

function getMotivationalQuote(progressPercent) {
  if (progressPercent >= 75) {
    return "Rythme impressionnant ! Tu es tout près de maîtriser ton programme hebdomadaire.";
  }
  if (progressPercent >= 40) {
    return "Belle régularité ! Chaque session de révision te rapproche de ton prochain niveau.";
  }
  return "Un pas après l'autre : consulte une ressource ou lance un Pomodoro pour gagner tes prochains XP.";
}

function Dashboard({
  profile,
  favorites,
  consulted,
  completedResources,
  tasks,
  weeklyMinutes,
  activityLog,
  levelInfo,
  badges,
  passedQuizCategories,
  quizHistory = [],
}) {
  const completedTasksCount = tasks.filter((t) => t.estTerminee).length;
  const weekDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const dateKey = getDateKey(date);
    const weekday = date.toLocaleDateString("fr-FR", { weekday: "short" });
    return {
      dateKey,
      jour: `${weekday.charAt(0).toUpperCase()}${weekday.slice(1)}`,
      minutes: Number(weeklyMinutes[dateKey]) || 0,
    };
  });
  const totalMinutes = weekDays.reduce((sum, day) => sum + day.minutes, 0);
  const bestDay = weekDays.reduce(
    (best, day) => (day.minutes > best.minutes ? day : best),
    weekDays[0] || { jour: "-", minutes: 0 },
  );

  // Progression globale calculée dynamiquement à partir des modules réels
  const resourceRatio =
    resourcesData.length > 0
      ? completedResources.length / resourcesData.length
      : 0;
  const taskRatio = tasks.length > 0 ? completedTasksCount / tasks.length : 0;
  const totalQuizzes = QUIZ_CATEGORIES.length || 1;
  const quizRatio = passedQuizCategories.length / totalQuizzes;
  const globalProgressPercent = Math.round(
    ((resourceRatio + taskRatio + quizRatio) / 3) * 100,
  );

  const weeklyGoalMinutes = (Number(profile.weeklyGoalHours) || 5) * 60;
  const weeklyGoalPercent = Math.min(
    100,
    Math.round((totalMinutes / weeklyGoalMinutes) * 100),
  );

  // Pourcentage de réussite basé sur les scores réels de quiz (ou moyenne pondérée)
  const successRatePercent =
    quizHistory.length > 0
      ? Math.round(
          quizHistory.reduce(
            (sum, attempt) => sum + (Number(attempt.percentage) || 0),
            0,
          ) / quizHistory.length,
        )
      : 0;

  const todayFormatted = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Dernières ressources consultées triées de la plus récente à la plus ancienne
  const continueLearningItems = [...consulted]
    .sort(
      (a, b) =>
        new Date(b.lastVisitedAt).getTime() -
        new Date(a.lastVisitedAt).getTime(),
    )
    .slice(0, 3)
    .map((entry) => {
      const resource = resourcesData.find((r) => r.id === entry.resourceId);
      if (!resource) return null;
      const isDone = completedResources.includes(resource.id);
      return {
        ...resource,
        progressPercent: isDone ? 100 : entry.progressPercent || 35,
        isDone,
      };
    })
    .filter(Boolean);

  const chartData = weekDays.map(({ jour, minutes }) => ({ jour, minutes }));

  const unlockedBadgesCount = badges.filter((b) => b.unlocked).length;

  return (
    <div>
      {/* Section A : Welcome Section */}
      <section className="welcome-banner">
        <div className="welcome-content">
          <div className="welcome-meta-row">
            <div className="welcome-date">
              <Calendar size={14} />
              <span>{todayFormatted}</span>
            </div>
            {profile.filiere && (
              <span className="welcome-filiere-pill">{profile.filiere}</span>
            )}
          </div>
          <h2>
            {getTimeGreeting()}, {profile.nom} 👋
          </h2>
          <p>{getMotivationalQuote(globalProgressPercent)}</p>
          <div className="welcome-actions">
            <Link to="/ressources" className="btn btn-primary">
              Explorer les ressources <ArrowRight size={16} />
            </Link>
            <Link
              to="/revisions?tab=pomodoro"
              className="btn"
              style={{
                background: "rgba(255,255,255,0.14)",
                color: "#ffffff",
                borderColor: "rgba(255,255,255,0.22)",
              }}
            >
              <Timer size={16} /> Lancer un Pomodoro
            </Link>
          </div>
        </div>

        <img
          src={welcomeIllustration}
          alt="Illustration apprentissage SkillUp"
          className="welcome-illustration"
        />
      </section>

      {/* Section B : Statistiques calculées dynamiquement */}
      <section className="stats-grid" aria-label="Statistiques d'apprentissage">
        <StatCard
          icon={BookOpen}
          label="Ressources consultées"
          value={consulted.length}
          hint={`${completedResources.length} / ${resourcesData.length} terminées`}
        />
        <StatCard
          icon={Heart}
          label="Ressources favorites"
          value={favorites.length}
          hint="Sauvegardées localement"
          iconBg="#ffe4e6"
          iconColor="#e11d48"
        />
        <StatCard
          icon={CheckCircle2}
          label="Tâches terminées"
          value={`${completedTasksCount} / ${tasks.length}`}
          hint={`${tasks.length - completedTasksCount} restante(s)`}
          iconBg="#dcfce7"
          iconColor="#16a34a"
        />
        <StatCard
          icon={Clock}
          label="Temps d'apprentissage"
          value={formatDuration(totalMinutes)}
          hint={`Objectif : ${profile.weeklyGoalHours}h / semaine`}
          iconBg="#dbeafe"
          iconColor="#2563eb"
        />
        <StatCard
          icon={Zap}
          label="Points XP"
          value={levelInfo.totalXp}
          hint={`Niv. ${levelInfo.level} • ${unlockedBadgesCount}/${badges.length} badges`}
          iconBg="#fef3c7"
          iconColor="#d97706"
        />
      </section>

      {/* Section C : Progression générale, Objectif hebdomadaire & Pourcentage de réussite */}
      <section className="progress-summary-grid progress-summary-grid-3">
        <div className="card">
          <div className="progress-card-header">
            <h3 className="section-title" style={{ margin: 0 }}>
              <TrendingUp size={19} color="var(--violet)" /> Progression générale
            </h3>
            <span className="badge badge-violet">{globalProgressPercent}%</span>
          </div>
          <p className="progress-card-desc">
            Basée sur vos cours terminés ({completedResources.length}/
            {resourcesData.length}), tâches ({completedTasksCount}/
            {tasks.length}) et quiz validés ({passedQuizCategories.length}/
            {totalQuizzes}).
          </p>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${globalProgressPercent}%` }}
            />
          </div>
        </div>

        <div className="card">
          <div className="progress-card-header">
            <h3 className="section-title" style={{ margin: 0 }}>
              <Sparkles size={19} color="var(--violet)" /> Objectif hebdomadaire
            </h3>
            <span className="badge badge-beginner">{weeklyGoalPercent}%</span>
          </div>
          <p className="progress-card-desc">
            Temps étudié cette semaine :{" "}
            <strong>{formatDuration(totalMinutes)}</strong> sur un objectif de{" "}
            <strong>{profile.weeklyGoalHours}h</strong>.
          </p>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${weeklyGoalPercent}%`,
                background: "linear-gradient(90deg, #16a34a, #4ade80)",
              }}
            />
          </div>
        </div>

        <div className="card">
          <div className="progress-card-header">
            <h3 className="section-title" style={{ margin: 0 }}>
              <Target size={19} color="var(--violet)" /> Pourcentage de réussite
            </h3>
            <span className="badge badge-xp">{successRatePercent}%</span>
          </div>
          <p className="progress-card-desc">
            Score moyen sur <strong>{quizHistory.length}</strong>{" "}
            tentative(s) de quiz ({passedQuizCategories.length}/{totalQuizzes}{" "}
            catégories validées).
          </p>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${successRatePercent}%`,
                background: "linear-gradient(90deg, #d97706, #fbbf24)",
              }}
            />
          </div>
        </div>
      </section>

      {/* Section E & D : Graphique Weekly Activity + Continue Learning */}
      <section className="dashboard-grid-2">
        <div className="card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "14px",
            }}
          >
            <h3 className="section-title" style={{ margin: 0 }}>
              <Activity size={19} color="var(--violet)" /> Activité hebdomadaire (minutes)
            </h3>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <span className="badge badge-violet">
                Pic : {bestDay.jour} ({bestDay.minutes} min)
              </span>
              <span className="badge badge-navy">7 derniers jours</span>
            </div>
          </div>

          <div style={{ width: "100%", height: 250 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 10, right: 12, left: -16, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="skillupArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7566E8" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#7566E8" stopOpacity={0.03} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                  dataKey="jour"
                  tick={{ fill: "var(--text-muted)", fontSize: 12, fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "var(--text-muted)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(value) => [`${value} min`, "Apprentissage"]}
                  contentStyle={{
                    borderRadius: "12px",
                    backgroundColor: "var(--white)",
                    color: "var(--text-main)",
                    border: "1px solid var(--border)",
                    boxShadow: "0 10px 25px rgba(16,27,58,0.12)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="minutes"
                  stroke="#7566E8"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#skillupArea)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "14px",
            }}
          >
            <h3 className="section-title" style={{ margin: 0 }}>
              <BookOpen size={19} color="var(--violet)" /> Continuer l&apos;apprentissage
            </h3>
            <Link to="/ressources" className="btn btn-ghost btn-sm">
              Tout voir
            </Link>
          </div>

          {continueLearningItems.length === 0 ? (
            <div className="empty-state" style={{ padding: "24px 16px" }}>
              <p style={{ margin: "0 0 12px", color: "var(--text-muted)" }}>
                Vous n&apos;avez pas encore consulté de ressource.
              </p>
              <Link to="/ressources" className="btn btn-primary btn-sm">
                Commencer un cours
              </Link>
            </div>
          ) : (
            <div className="continue-list">
              {continueLearningItems.map((item) => (
                <div key={item.id} className="continue-item">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="continue-item-thumb"
                  />
                  <div className="continue-item-info">
                    <h4>{item.title}</h4>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        marginBottom: "6px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          color: "var(--text-muted)",
                        }}
                      >
                        {item.category}
                      </span>
                      <span
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          color: item.isDone
                            ? "var(--success)"
                            : "var(--violet)",
                        }}
                      >
                        {item.progressPercent}%
                      </span>
                    </div>
                    <div className="progress-track" style={{ height: "6px" }}>
                      <div
                        className="progress-fill"
                        style={{ width: `${item.progressPercent}%` }}
                      />
                    </div>
                  </div>
                  <Link
                    to={`/ressources/${item.id}`}
                    className="btn btn-secondary btn-sm"
                  >
                    {item.isDone ? "Revoir" : "Continuer"}
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section F : Recent Activity */}
      <section className="card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "14px",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          <h3 className="section-title" style={{ margin: 0 }}>
            <Award size={19} color="var(--violet)" /> Activité récente
          </h3>
          <Link to="/profil" className="btn btn-ghost btn-sm">
            Voir badges & niveau ({unlockedBadgesCount}/{badges.length})
          </Link>
        </div>

        {activityLog.length === 0 ? (
          <p style={{ margin: 0, color: "var(--text-muted)" }}>
            Aucune activité récente enregistrée.
          </p>
        ) : (
          <div className="activity-feed">
            {activityLog.slice(0, 6).map((act) => (
              <div key={act.id} className="activity-row">
                <div className="activity-row-left">
                  <div className="activity-dot">
                    {act.type === "pomodoro" ? (
                      <Timer size={16} />
                    ) : act.type === "quiz" ? (
                      <Award size={16} />
                    ) : act.type === "task" ? (
                      <CheckCircle2 size={16} />
                    ) : (
                      <BookOpen size={16} />
                    )}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: "0.9rem",
                        color: "var(--navy-dark)",
                      }}
                    >
                      {act.title}
                    </div>
                    <div
                      style={{
                        fontSize: "0.76rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      {new Date(act.timestamp).toLocaleString("fr-FR", {
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </div>
                {act.xp > 0 && (
                  <span className="badge badge-xp">+{act.xp} XP</span>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
