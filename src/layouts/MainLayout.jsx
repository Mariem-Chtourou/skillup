import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

function MainLayout({
  profile,
  levelInfo,
  favoritesCount,
  notifications,
  onMarkAllRead,
  theme,
  onToggleTheme,
  pomodoroRuntime,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        favoritesCount={favoritesCount}
        levelInfo={levelInfo}
      />

      <div className="main-wrapper">
        <Header
          onOpenSidebar={() => setSidebarOpen(true)}
          profile={profile}
          levelInfo={levelInfo}
          notifications={notifications}
          onMarkAllRead={onMarkAllRead}
          theme={theme}
          onToggleTheme={onToggleTheme}
          pomodoroRuntime={pomodoroRuntime}
        />

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
