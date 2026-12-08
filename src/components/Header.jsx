import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bell, Menu, Search, CheckCheck, Moon, Sun, Timer, X } from "lucide-react";

function formatCompactTimer(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function Header({
  onOpenSidebar,
  profile,
  levelInfo,
  notifications,
  onMarkAllRead,
  theme,
  onToggleTheme,
  pomodoroRuntime,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [showNotifs, setShowNotifs] = useState(false);
  const notifContainerRef = useRef(null);
  const navigate = useNavigate();

  const unreadCount = profile.notificationsEnabled
    ? notifications.filter((item) => !item.read).length
    : 0;

  useEffect(() => {
    if (!showNotifs) return undefined;

    const handleClickOutside = (event) => {
      if (
        notifContainerRef.current &&
        !notifContainerRef.current.contains(event.target)
      ) {
        setShowNotifs(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowNotifs(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showNotifs]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed) {
      navigate(`/ressources?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/ressources");
    }
  };

  return (
    <header className="top-header">
      <div className="header-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenSidebar}
          aria-label="Ouvrir le menu de navigation"
        >
          <Menu size={20} />
        </button>

        <form className="header-search" onSubmit={handleSearchSubmit}>
          <Search size={17} className="header-search-icon" />
          <input
            type="text"
            placeholder="Rechercher un cours, React, Python, IA..."
            aria-label="Rechercher une ressource pédagogique"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              type="button"
              className="header-search-clear"
              onClick={() => setSearchTerm("")}
              aria-label="Effacer la recherche"
            >
              <X size={14} />
            </button>
          )}
          <button type="submit" className="header-search-btn">
            Chercher
          </button>
        </form>
      </div>

      <div className="header-actions" ref={notifContainerRef}>
        {pomodoroRuntime?.isRunning && (
          <Link
            to="/revisions?tab=pomodoro"
            className="header-pomodoro-pill"
            title="Session Pomodoro en cours"
          >
            <Timer size={14} />
            <span>{formatCompactTimer(pomodoroRuntime.secondsLeft)}</span>
          </Link>
        )}

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={
            theme === "dark" ? "Activer le mode clair" : "Activer le mode sombre"
          }
          title={theme === "dark" ? "Mode clair" : "Mode sombre"}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={() => setShowNotifs((prev) => !prev)}
          aria-label="Afficher les notifications"
          aria-expanded={showNotifs}
        >
          <Bell size={19} />
          {unreadCount > 0 && <span className="notif-dot">{unreadCount}</span>}
        </button>

        {showNotifs && (
          <div className="notif-dropdown" role="dialog" aria-label="Notifications">
            <div className="notif-dropdown-header">
              <h4>Activité & Notifications</h4>
              {unreadCount > 0 && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={onMarkAllRead}
                >
                  <CheckCheck size={14} /> Tout lire
                </button>
              )}
            </div>

            {!profile.notificationsEnabled ? (
              <p style={{ margin: 0, fontSize: "0.84rem", color: "var(--text-muted)" }}>
                Les alertes sont désactivées dans vos préférences (Profil).
              </p>
            ) : notifications.length === 0 ? (
              <p style={{ margin: 0, fontSize: "0.84rem", color: "var(--text-muted)" }}>
                Aucune notification pour le moment.
              </p>
            ) : (
              <div className="notif-list">
                {notifications.slice(0, 6).map((item) => (
                  <div
                    key={item.id}
                    className={`notif-item ${!item.read ? "unread" : ""}`}
                  >
                    <p>{item.title}</p>
                    <span>
                      {new Date(item.timestamp).toLocaleString("fr-FR", {
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                      {item.xp > 0 ? ` • +${item.xp} XP` : ""}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <Link
          to="/profil"
          className="header-profile-pill"
          onClick={() => setShowNotifs(false)}
        >
          <img
            src={profile.avatar}
            alt={profile.nom}
            className="header-avatar"
          />
          <div className="header-profile-info">
            <span className="header-profile-name">{profile.nom}</span>
            <span className="header-profile-meta">
              Niv. {levelInfo.level} • {levelInfo.totalXp} XP
            </span>
          </div>
        </Link>
      </div>
    </header>
  );
}

export default Header;
