import { useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Heart,
  CalendarCheck2,
  Bot,
  HelpCircle,
  User,
  Sparkles,
  X,
} from "lucide-react";

function Sidebar({ isOpen, onClose, favoritesCount, levelInfo }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const navItems = [
    { to: "/", label: "Accueil", icon: LayoutDashboard, end: true },
    { to: "/ressources", label: "Ressources", icon: BookOpen },
    {
      to: "/favoris",
      label: "Favoris",
      icon: Heart,
      badge: favoritesCount > 0 ? favoritesCount : null,
    },
    { to: "/revisions", label: "Révisions", icon: CalendarCheck2 },
    { to: "/assistant", label: "Assistant IA", icon: Bot },
    { to: "/quiz", label: "Quiz", icon: HelpCircle },
    { to: "/profil", label: "Profil", icon: User },
  ];

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? "open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? "open" : ""}`} aria-label="Navigation principale">
        <div className="sidebar-brand">
          <div className="brand-logo" aria-hidden="true">
            <Sparkles size={22} />
          </div>
          <div className="brand-text" style={{ flex: 1 }}>
            <h1>SkillUp</h1>
            <p>Learn Smarter, Grow Faster.</p>
          </div>
          <button
            type="button"
            className="btn-ghost"
            onClick={onClose}
            aria-label="Fermer le menu"
            style={{
              display: isOpen ? "inline-flex" : "none",
              color: "#cbd5e1",
            }}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <span className="sidebar-link-main">
                  <Icon size={18} />
                  <span>{item.label}</span>
                </span>
                {item.badge !== null && item.badge !== undefined && (
                  <span className="sidebar-badge">{item.badge}</span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <Link to="/profil" onClick={onClose} className="sidebar-xp-card">
          <div className="sidebar-xp-top">
            <span className="sidebar-xp-level">
              Niv. {levelInfo.level} • {levelInfo.rank}
            </span>
            <span className="sidebar-xp-value">{levelInfo.totalXp} XP</span>
          </div>
          <div className="sidebar-xp-track">
            <div
              className="sidebar-xp-fill"
              style={{ width: `${levelInfo.progressPercent}%` }}
            />
          </div>
          <p className="sidebar-xp-hint">
            Encore {levelInfo.xpToNext} XP pour le niveau {levelInfo.level + 1}
          </p>
        </Link>
      </aside>
    </>
  );
}

export default Sidebar;
