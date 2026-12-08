import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckSquare, Timer, CalendarDays } from "lucide-react";
import TodoSection from "../components/TodoSection";
import PomodoroTimer from "../components/PomodoroTimer";
import WeeklyPlanner from "../components/WeeklyPlanner";

const VALID_TABS = ["todo", "pomodoro", "planner"];

function Revisions({
  tasks,
  onAddTask,
  onUpdateTask,
  onToggleTask,
  onDeleteTask,
  pomodoro,
  pomodoroRuntime,
  pomodoroNotice,
  soundEnabled,
  onToggleSound,
  onPomodoroStart,
  onPomodoroPause,
  onPomodoroReset,
  onPomodoroSelectMode,
  plannerSessions,
  onAddPlannerSession,
  onUpdatePlannerSession,
  onDeletePlannerSession,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedTab = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState(
    VALID_TABS.includes(requestedTab) ? requestedTab : "todo",
  );

  useEffect(() => {
    if (VALID_TABS.includes(requestedTab)) {
      setActiveTab(requestedTab);
    }
  }, [requestedTab]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Espace Révisions & Productivité</h2>
          <p className="page-subtitle">
            Organisez vos tâches, lancez des sessions Pomodoro et planifiez
            votre semaine d&apos;étude.
          </p>
        </div>

        <div className="tabs-bar" style={{ marginBottom: 0 }}>
          <button
            type="button"
            className={`tab-btn ${activeTab === "todo" ? "active" : ""}`}
            onClick={() => handleTabChange("todo")}
          >
            <CheckSquare size={16} /> To-Do List ({tasks.length})
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "pomodoro" ? "active" : ""}`}
            onClick={() => handleTabChange("pomodoro")}
          >
            <Timer size={16} /> Pomodoro Timer
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === "planner" ? "active" : ""}`}
            onClick={() => handleTabChange("planner")}
          >
            <CalendarDays size={16} /> Weekly Planner
          </button>
        </div>
      </div>

      {activeTab === "todo" && (
        <TodoSection
          tasks={tasks}
          onAddTask={onAddTask}
          onUpdateTask={onUpdateTask}
          onToggleTask={onToggleTask}
          onDeleteTask={onDeleteTask}
        />
      )}

      {activeTab === "pomodoro" && (
        <PomodoroTimer
          pomodoro={pomodoro}
          runtime={pomodoroRuntime}
          sessionNotice={pomodoroNotice}
          soundEnabled={soundEnabled}
          onToggleSound={onToggleSound}
          onStart={onPomodoroStart}
          onPause={onPomodoroPause}
          onReset={onPomodoroReset}
          onSelectMode={onPomodoroSelectMode}
        />
      )}

      {activeTab === "planner" && (
        <WeeklyPlanner
          sessions={plannerSessions}
          onAddSession={onAddPlannerSession}
          onUpdateSession={onUpdatePlannerSession}
          onDeleteSession={onDeletePlannerSession}
        />
      )}
    </div>
  );
}

export default Revisions;
