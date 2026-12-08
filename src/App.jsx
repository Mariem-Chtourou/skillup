import { lazy, Suspense, useState, useEffect, useRef, useCallback } from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import ToastContainer from "./components/ToastContainer";
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Ressources = lazy(() => import("./pages/Ressources"));
const ResourceDetail = lazy(() => import("./pages/ResourceDetail"));
const Favoris = lazy(() => import("./pages/Favoris"));
const Revisions = lazy(() => import("./pages/Revisions"));
const AssistantIA = lazy(() => import("./pages/AssistantIA"));
const Quiz = lazy(() => import("./pages/Quiz"));
const Profil = lazy(() => import("./pages/Profil"));
const NotFound = lazy(() => import("./pages/NotFound"));
import { resourcesData } from "./data/resourcesData";
import {
  getInitialProfile,
  getInitialTasks,
  getInitialPlannerSessions,
  getInitialConsulted,
  getInitialFavorites,
  getInitialCompletedResources,
  getInitialPomodoro,
  getInitialPomodoroRuntime,
  getInitialQuizHistory,
  getInitialXpState,
  getInitialWeeklyMinutes,
  normalizeWeeklyMinutes,
  getInitialActivityLog,
  getInitialChats,
  getTodayDayKey,
} from "./data/initialData";
import {
  STORAGE_KEYS,
  loadFromStorage,
  saveToStorage,
  clearAllSkillUpStorage,
} from "./services/storageService";
import {
  XP_REWARDS,
  getLevelInfo,
  evaluateBadges,
} from "./services/gamificationService";

const POMODORO_DURATIONS = {
  focus: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

function playCompletionChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.12);
      gain.gain.setValueAtTime(0.08, now + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.12);
      osc.stop(now + idx * 0.12 + 0.36);
    });
  } catch {
    // Ignore si l'audio est bloqué par le navigateur
  }
}

function App() {
  const [theme, setTheme] = useState(() =>
    loadFromStorage(STORAGE_KEYS.THEME, "light"),
  );
  const [profile, setProfile] = useState(() =>
    loadFromStorage(STORAGE_KEYS.PROFILE, getInitialProfile),
  );
  const [favorites, setFavorites] = useState(() =>
    loadFromStorage(STORAGE_KEYS.FAVORITES, getInitialFavorites),
  );
  const [consulted, setConsulted] = useState(() =>
    loadFromStorage(STORAGE_KEYS.CONSULTED, getInitialConsulted),
  );
  const [completedResources, setCompletedResources] = useState(() =>
    loadFromStorage(
      STORAGE_KEYS.COMPLETED_RESOURCES,
      getInitialCompletedResources,
    ),
  );
  const [tasks, setTasks] = useState(() =>
    loadFromStorage(STORAGE_KEYS.TASKS, getInitialTasks),
  );
  const [pomodoro, setPomodoro] = useState(() =>
    loadFromStorage(STORAGE_KEYS.POMODORO, getInitialPomodoro),
  );
  const [pomodoroRuntime, setPomodoroRuntime] = useState(() => {
    const saved = loadFromStorage(
      STORAGE_KEYS.POMODORO_RUNTIME,
      getInitialPomodoroRuntime,
    );
    if (saved?.isRunning && saved?.targetEndMs) {
      const remaining = Math.max(0, Math.ceil((saved.targetEndMs - Date.now()) / 1000));
      return {
        ...saved,
        secondsLeft: remaining,
        isRunning: remaining > 0,
        targetEndMs: remaining > 0 ? saved.targetEndMs : null,
      };
    }
    return saved;
  });
  const [pomodoroNotice, setPomodoroNotice] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [plannerSessions, setPlannerSessions] = useState(() =>
    loadFromStorage(STORAGE_KEYS.PLANNER, getInitialPlannerSessions),
  );
  const [quizHistory, setQuizHistory] = useState(() =>
    loadFromStorage(STORAGE_KEYS.QUIZ_HISTORY, getInitialQuizHistory),
  );
  const [xpState, setXpState] = useState(() => {
    const loaded = loadFromStorage(STORAGE_KEYS.XP_STATE, getInitialXpState);
    return {
      completedRewardedIds: [],
      ...loaded,
    };
  });
  const [weeklyMinutes, setWeeklyMinutes] = useState(() =>
    normalizeWeeklyMinutes(
      loadFromStorage(STORAGE_KEYS.WEEKLY_MINUTES, getInitialWeeklyMinutes),
    ),
  );
  const [activityLog, setActivityLog] = useState(() =>
    loadFromStorage(STORAGE_KEYS.ACTIVITY_LOG, getInitialActivityLog),
  );
  const [chats, setChats] = useState(() =>
    loadFromStorage(STORAGE_KEYS.CHATS, getInitialChats),
  );
  const [toasts, setToasts] = useState([]);
  const toastTimersRef = useRef({});

  const dismissToast = useCallback((toastId) => {
    if (toastTimersRef.current[toastId]) {
      clearTimeout(toastTimersRef.current[toastId]);
      delete toastTimersRef.current[toastId];
    }
    setToasts((prev) => prev.filter((item) => item.id !== toastId));
  }, []);

  const addToast = useCallback(
    (title, message = "", variant = "info") => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-3), { id, title, message, variant }]);
      toastTimersRef.current[id] = setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast],
  );

  useEffect(() => {
    const timers = toastTimersRef.current;
    return () => {
      Object.values(timers).forEach((timerId) => clearTimeout(timerId));
    };
  }, []);

  // Application du thème (clair / sombre) sur <html>
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    saveToStorage(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  // Persistance automatique dans localStorage via useEffect
  useEffect(() => saveToStorage(STORAGE_KEYS.PROFILE, profile), [profile]);
  useEffect(() => saveToStorage(STORAGE_KEYS.FAVORITES, favorites), [favorites]);
  useEffect(() => saveToStorage(STORAGE_KEYS.CONSULTED, consulted), [consulted]);
  useEffect(
    () => saveToStorage(STORAGE_KEYS.COMPLETED_RESOURCES, completedResources),
    [completedResources],
  );
  useEffect(() => saveToStorage(STORAGE_KEYS.TASKS, tasks), [tasks]);
  useEffect(() => saveToStorage(STORAGE_KEYS.POMODORO, pomodoro), [pomodoro]);
  useEffect(
    () => saveToStorage(STORAGE_KEYS.POMODORO_RUNTIME, pomodoroRuntime),
    [pomodoroRuntime],
  );
  useEffect(
    () => saveToStorage(STORAGE_KEYS.PLANNER, plannerSessions),
    [plannerSessions],
  );
  useEffect(
    () => saveToStorage(STORAGE_KEYS.QUIZ_HISTORY, quizHistory),
    [quizHistory],
  );
  useEffect(() => saveToStorage(STORAGE_KEYS.XP_STATE, xpState), [xpState]);
  useEffect(
    () => saveToStorage(STORAGE_KEYS.WEEKLY_MINUTES, weeklyMinutes),
    [weeklyMinutes],
  );
  useEffect(
    () => saveToStorage(STORAGE_KEYS.ACTIVITY_LOG, activityLog),
    [activityLog],
  );
  useEffect(() => saveToStorage(STORAGE_KEYS.CHATS, chats), [chats]);

  const appendActivity = useCallback((type, title, xp = 0) => {
    const newEntry = {
      id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type,
      title,
      xp,
      timestamp: new Date().toISOString(),
      read: false,
    };
    setActivityLog((prev) => [newEntry, ...prev].slice(0, 30));
  }, []);

  const addStudyMinutesToday = useCallback((minutes) => {
    const todayKey = getTodayDayKey();
    setWeeklyMinutes((prev) => ({
      ...prev,
      [todayKey]: (Number(prev[todayKey]) || 0) + minutes,
    }));
  }, []);

  // Pomodoro Focus terminé (+15 XP et +25 min)
  const handleCompleteFocusSession = useCallback(() => {
    setPomodoro((prev) => ({
      completedSessions: prev.completedSessions + 1,
      totalFocusMinutes: prev.totalFocusMinutes + 25,
    }));
    setXpState((prev) => ({
      ...prev,
      totalXp: prev.totalXp + XP_REWARDS.POMODORO_SESSION,
    }));
    addStudyMinutesToday(25);
    appendActivity(
      "pomodoro",
      "Session Pomodoro Focus terminée (25 min)",
      XP_REWARDS.POMODORO_SESSION,
    );
    addToast(
      `+${XP_REWARDS.POMODORO_SESSION} XP gagnés !`,
      "Session Pomodoro Focus de 25 min terminée.",
      "xp",
    );
  }, [addStudyMinutesToday, appendActivity, addToast]);

  // Minuteur Pomodoro centralisé (persiste lors du changement d'onglet ou de page)
  useEffect(() => {
    if (!pomodoroRuntime.isRunning || !pomodoroRuntime.targetEndMs) {
      return undefined;
    }

    const tick = () => {
      const remaining = Math.max(
        0,
        Math.ceil((pomodoroRuntime.targetEndMs - Date.now()) / 1000),
      );
      if (remaining > 0) {
        setPomodoroRuntime((prev) =>
          prev.secondsLeft === remaining ? prev : { ...prev, secondsLeft: remaining },
        );
        return;
      }

      if (soundEnabled) {
        playCompletionChime();
      }

      if (pomodoroRuntime.mode === "focus") {
        handleCompleteFocusSession();
        const nextCycle = pomodoroRuntime.cycleProgress + 1;
        if (nextCycle >= 4) {
          setPomodoroRuntime({
            mode: "longBreak",
            secondsLeft: POMODORO_DURATIONS.longBreak,
            isRunning: false,
            targetEndMs: null,
            cycleProgress: 0,
          });
          setPomodoroNotice(
            "Session Focus terminée (+15 XP) ! Cycle de 4 atteint : place à une pause longue (15 min).",
          );
        } else {
          setPomodoroRuntime({
            mode: "shortBreak",
            secondsLeft: POMODORO_DURATIONS.shortBreak,
            isRunning: false,
            targetEndMs: null,
            cycleProgress: nextCycle,
          });
          setPomodoroNotice(
            "Session Focus terminée (+15 XP) ! Profitez d'une courte pause de 5 minutes.",
          );
        }
      } else {
        setPomodoroRuntime((prev) => ({
          ...prev,
          mode: "focus",
          secondsLeft: POMODORO_DURATIONS.focus,
          isRunning: false,
          targetEndMs: null,
        }));
        setPomodoroNotice("Pause terminée ! Prêt pour une nouvelle session Focus.");
        addToast("Pause terminée", "Prêt pour une nouvelle session Focus !", "info");
      }
    };

    const intervalId = setInterval(tick, 500);
    return () => clearInterval(intervalId);
  }, [
    pomodoroRuntime.isRunning,
    pomodoroRuntime.targetEndMs,
    pomodoroRuntime.mode,
    pomodoroRuntime.cycleProgress,
    soundEnabled,
    handleCompleteFocusSession,
    addToast,
  ]);

  const handlePomodoroStart = () => {
    setPomodoroNotice("");
    setPomodoroRuntime((prev) => ({
      ...prev,
      isRunning: true,
      targetEndMs: Date.now() + prev.secondsLeft * 1000,
    }));
  };

  const handlePomodoroPause = () => {
    setPomodoroRuntime((prev) => {
      const remaining = prev.targetEndMs
        ? Math.max(0, Math.ceil((prev.targetEndMs - Date.now()) / 1000))
        : prev.secondsLeft;
      return {
        ...prev,
        isRunning: false,
        secondsLeft: remaining,
        targetEndMs: null,
      };
    });
  };

  const handlePomodoroReset = () => {
    setPomodoroNotice("");
    setPomodoroRuntime((prev) => ({
      ...prev,
      isRunning: false,
      secondsLeft: POMODORO_DURATIONS[prev.mode],
      targetEndMs: null,
    }));
  };

  const handlePomodoroSelectMode = (nextMode) => {
    setPomodoroNotice("");
    setPomodoroRuntime((prev) => ({
      ...prev,
      mode: nextMode,
      isRunning: false,
      secondsLeft: POMODORO_DURATIONS[nextMode],
      targetEndMs: null,
    }));
  };

  // Favoris (avec dédoublonnage strict et retour toast)
  const handleToggleFavorite = (resourceId) => {
    const resource = resourcesData.find((r) => r.id === resourceId);
    const exists = favorites.includes(resourceId);
    setFavorites((prev) =>
      exists ? prev.filter((id) => id !== resourceId) : [...prev, resourceId],
    );
    if (resource) {
      addToast(
        exists ? "Retiré des favoris" : "Ajouté aux favoris",
        resource.title,
        exists ? "info" : "success",
      );
    }
  };

  // Consultation d'une ressource (+5 XP attribués une seule fois par ressource)
  const handleConsultResource = (resourceId) => {
    const resource = resourcesData.find((r) => r.id === resourceId);
    if (!resource) return;

    const nowIso = new Date().toISOString();
    const isCompleted = completedResources.includes(resourceId);

    setConsulted((prev) => {
      const existing = prev.find((item) => item.resourceId === resourceId);
      if (existing) {
        return prev.map((item) =>
          item.resourceId === resourceId
            ? {
                ...item,
                lastVisitedAt: nowIso,
                progressPercent: isCompleted ? 100 : item.progressPercent,
              }
            : item,
        );
      }
      return [
        ...prev,
        {
          resourceId,
          lastVisitedAt: nowIso,
          progressPercent: isCompleted ? 100 : 35,
          checkedSections: [],
        },
      ];
    });

    if (!xpState.consultedIds.includes(resourceId)) {
      setXpState((prev) =>
        prev.consultedIds.includes(resourceId)
          ? prev
          : {
              ...prev,
              totalXp: prev.totalXp + XP_REWARDS.CONSULT_RESOURCE,
              consultedIds: [...prev.consultedIds, resourceId],
            },
      );
      addStudyMinutesToday(10);
      appendActivity(
        "resource",
        `Ressource consultée : ${resource.title}`,
        XP_REWARDS.CONSULT_RESOURCE,
      );
      addToast(
        `+${XP_REWARDS.CONSULT_RESOURCE} XP`,
        `Découverte : ${resource.title}`,
        "xp",
      );
    }
  };

  // Suivi de progression section par section sur une ressource
  const handleToggleSectionProgress = (resourceId, sectionIdx, totalSections) => {
    const resource = resourcesData.find((r) => r.id === resourceId);
    if (!resource || totalSections <= 0) return;

    const existingEntry = consulted.find((item) => item.resourceId === resourceId);
    const currentSections = Array.isArray(existingEntry?.checkedSections)
      ? existingEntry.checkedSections
      : [];
    const nextSections = currentSections.includes(sectionIdx)
      ? currentSections.filter((idx) => idx !== sectionIdx)
      : [...currentSections, sectionIdx];
    const nextProgress = Math.max(
      25,
      Math.round((nextSections.length / totalSections) * 100),
    );
    const becameAllRead = nextSections.length === totalSections;

    setConsulted((prev) =>
      prev.map((item) =>
        item.resourceId === resourceId
          ? {
              ...item,
              checkedSections: nextSections,
              progressPercent: nextProgress,
            }
          : item,
      ),
    );

    if (becameAllRead && !completedResources.includes(resourceId)) {
      handleToggleCompleteResource(resourceId);
    }
  };

  // Marquer une ressource comme terminée / non terminée
  const handleToggleCompleteResource = (resourceId) => {
    const resource = resourcesData.find((r) => r.id === resourceId);
    if (!resource) return;

    const alreadyDone = completedResources.includes(resourceId);
    const allSectionIndexes = resource.sections.map((_, idx) => idx);

    setCompletedResources((prev) =>
      alreadyDone
        ? prev.filter((id) => id !== resourceId)
        : [...prev, resourceId],
    );

    setConsulted((prev) =>
      prev.map((item) =>
        item.resourceId === resourceId
          ? {
              ...item,
              progressPercent: alreadyDone ? 50 : 100,
              checkedSections: alreadyDone ? [] : allSectionIndexes,
            }
          : item,
      ),
    );

    if (!alreadyDone) {
      const rewardedIds = xpState.completedRewardedIds || [];
      if (!rewardedIds.includes(resourceId)) {
        setXpState((prev) => ({
          ...prev,
          completedRewardedIds: [...(prev.completedRewardedIds || []), resourceId],
        }));
        addStudyMinutesToday(15);
        appendActivity("resource", `Ressource terminée : ${resource.title}`, 0);
      }
      addToast("Cours terminé !", resource.title, "success");
    }
  };

  // CRUD To-Do List (immutabilité stricte)
  const handleAddTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      ...taskData,
      estTerminee: false,
      xpAwarded: false,
    };
    setTasks((prev) => [newTask, ...prev]);
    addToast("Tâche ajoutée", newTask.titre, "success");
  };

  const handleUpdateTask = (taskId, updatedFields) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, ...updatedFields } : task,
      ),
    );
    addToast("Tâche mise à jour", updatedFields.titre || "", "info");
  };

  const handleToggleTask = (taskId) => {
    const target = tasks.find((t) => t.id === taskId);
    if (!target) return;

    const becomingCompleted = !target.estTerminee;
    const shouldAwardXp =
      becomingCompleted &&
      !target.xpAwarded &&
      !xpState.completedTaskIds.includes(taskId);

    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              estTerminee: becomingCompleted,
              xpAwarded: task.xpAwarded || shouldAwardXp,
            }
          : task,
      ),
    );

    if (shouldAwardXp) {
      setXpState((prev) =>
        prev.completedTaskIds.includes(taskId)
          ? prev
          : {
              ...prev,
              totalXp: prev.totalXp + XP_REWARDS.COMPLETE_TASK,
              completedTaskIds: [...prev.completedTaskIds, taskId],
            },
      );
      appendActivity(
        "task",
        `Tâche terminée : ${target.titre}`,
        XP_REWARDS.COMPLETE_TASK,
      );
      addToast(
        `+${XP_REWARDS.COMPLETE_TASK} XP`,
        `Tâche terminée : ${target.titre}`,
        "xp",
      );
    }
  };

  const handleDeleteTask = (taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
    addToast("Tâche supprimée", "", "info");
  };

  // CRUD Weekly Planner
  const handleAddPlannerSession = (sessionData) => {
    const newSession = {
      id: `plan-${Date.now()}`,
      ...sessionData,
    };
    setPlannerSessions((prev) => [...prev, newSession]);
    addToast(
      "Séance planifiée",
      `${newSession.matiere} • ${newSession.jour} à ${newSession.heure}`,
      "success",
    );
  };

  const handleUpdatePlannerSession = (sessionId, updatedFields) => {
    setPlannerSessions((prev) =>
      prev.map((item) =>
        item.id === sessionId ? { ...item, ...updatedFields } : item,
      ),
    );
    addToast("Séance modifiée", "", "info");
  };

  const handleDeletePlannerSession = (sessionId) => {
    setPlannerSessions((prev) => prev.filter((item) => item.id !== sessionId));
    addToast("Séance supprimée", "", "info");
  };

  // Quiz terminé (+20 XP si >= 60% et catégorie pas encore validée)
  const handleCompleteQuiz = ({ category, score, total, percentage, passed }) => {
    const attempt = {
      id: `quiz-${Date.now()}`,
      category,
      score,
      total,
      percentage,
      passed,
      date: new Date().toISOString(),
    };
    setQuizHistory((prev) => [attempt, ...prev]);
    addStudyMinutesToday(10);

    const canEarnXp =
      passed && !xpState.passedQuizCategories.includes(category);
    const xpEarned = canEarnXp ? XP_REWARDS.PASS_QUIZ : 0;

    if (canEarnXp) {
      setXpState((prev) =>
        prev.passedQuizCategories.includes(category)
          ? prev
          : {
              ...prev,
              totalXp: prev.totalXp + XP_REWARDS.PASS_QUIZ,
              passedQuizCategories: [...prev.passedQuizCategories, category],
            },
      );
      addToast(
        `+${XP_REWARDS.PASS_QUIZ} XP`,
        `Quiz ${category} validé (${percentage}%) !`,
        "xp",
      );
    }

    appendActivity(
      "quiz",
      `Quiz ${category} : ${score}/${total} (${percentage}%)`,
      xpEarned,
    );

    return xpEarned;
  };

  const handleMarkAllNotificationsRead = () => {
    setActivityLog((prev) => prev.map((item) => ({ ...item, read: true })));
  };

  const handleSaveProfile = (nextProfile) => {
    setProfile(nextProfile);
    addToast("Profil mis à jour", "Vos préférences sont sauvegardées.", "success");
  };

  const handleResetDemoData = () => {
    clearAllSkillUpStorage();
    setTheme("light");
    setProfile(getInitialProfile());
    setFavorites(getInitialFavorites());
    setConsulted(getInitialConsulted());
    setCompletedResources(getInitialCompletedResources());
    setTasks(getInitialTasks());
    setPomodoro(getInitialPomodoro());
    setPomodoroRuntime(getInitialPomodoroRuntime());
    setPomodoroNotice("");
    setPlannerSessions(getInitialPlannerSessions());
    setQuizHistory(getInitialQuizHistory());
    setXpState(getInitialXpState());
    setWeeklyMinutes(getInitialWeeklyMinutes());
    setActivityLog(getInitialActivityLog());
    setChats(getInitialChats());
    addToast(
      "Données réinitialisées",
      "Les données de démonstration ont été restaurées.",
      "info",
    );
  };

  const completedTasksCount = tasks.filter((t) => t.estTerminee).length;
  const completedCategoriesCount = new Set(
    completedResources
      .map((id) => resourcesData.find((r) => r.id === id)?.category)
      .filter(Boolean),
  ).size;

  const levelInfo = getLevelInfo(xpState.totalXp);
  const badges = evaluateBadges({
    consultedCount: consulted.length,
    completedTasksCount,
    pomodoroSessions: pomodoro.completedSessions,
    quizHistory,
    completedCategoriesCount,
  });

  return (
    <>
      <Suspense
        fallback={
          <div className="main-content" role="status" aria-live="polite">
            Chargement de la page…
          </div>
        }
      >
        <Routes>
          <Route
            path="/"
            element={
              <MainLayout
                profile={profile}
                levelInfo={levelInfo}
                favoritesCount={favorites.length}
                notifications={activityLog}
                onMarkAllRead={handleMarkAllNotificationsRead}
                theme={theme}
                onToggleTheme={() =>
                  setTheme((prev) => (prev === "dark" ? "light" : "dark"))
                }
                pomodoroRuntime={pomodoroRuntime}
              />
            }
          >
            <Route
              index
              element={
                <Dashboard
                  profile={profile}
                  favorites={favorites}
                  consulted={consulted}
                  completedResources={completedResources}
                  tasks={tasks}
                  weeklyMinutes={weeklyMinutes}
                  activityLog={activityLog}
                  levelInfo={levelInfo}
                  badges={badges}
                  passedQuizCategories={xpState.passedQuizCategories}
                  quizHistory={quizHistory}
                />
              }
            />

            <Route
              path="ressources"
              element={
                <Ressources
                  favorites={favorites}
                  completedResources={completedResources}
                  consulted={consulted}
                  onToggleFavorite={handleToggleFavorite}
                />
              }
            />

            <Route
              path="ressources/:id"
              element={
                <ResourceDetail
                  favorites={favorites}
                  completedResources={completedResources}
                  consulted={consulted}
                  onConsultResource={handleConsultResource}
                  onToggleFavorite={handleToggleFavorite}
                  onToggleCompleteResource={handleToggleCompleteResource}
                  onToggleSectionProgress={handleToggleSectionProgress}
                />
              }
            />

            <Route
              path="favoris"
              element={
                <Favoris
                  favorites={favorites}
                  completedResources={completedResources}
                  consulted={consulted}
                  onToggleFavorite={handleToggleFavorite}
                />
              }
            />

            <Route
              path="revisions"
              element={
                <Revisions
                  tasks={tasks}
                  onAddTask={handleAddTask}
                  onUpdateTask={handleUpdateTask}
                  onToggleTask={handleToggleTask}
                  onDeleteTask={handleDeleteTask}
                  pomodoro={pomodoro}
                  pomodoroRuntime={pomodoroRuntime}
                  pomodoroNotice={pomodoroNotice}
                  soundEnabled={soundEnabled}
                  onToggleSound={() => setSoundEnabled((prev) => !prev)}
                  onPomodoroStart={handlePomodoroStart}
                  onPomodoroPause={handlePomodoroPause}
                  onPomodoroReset={handlePomodoroReset}
                  onPomodoroSelectMode={handlePomodoroSelectMode}
                  plannerSessions={plannerSessions}
                  onAddPlannerSession={handleAddPlannerSession}
                  onUpdatePlannerSession={handleUpdatePlannerSession}
                  onDeletePlannerSession={handleDeletePlannerSession}
                />
              }
            />

            <Route
              path="assistant"
              element={
                <AssistantIA
                  chats={chats}
                  onSaveChats={setChats}
                  defaultBeginnerAI={profile.defaultBeginnerAI}
                />
              }
            />

            <Route
              path="quiz"
              element={
                <Quiz
                  quizHistory={quizHistory}
                  passedQuizCategories={xpState.passedQuizCategories}
                  onCompleteQuiz={handleCompleteQuiz}
                />
              }
            />

            <Route
              path="profil"
              element={
                <Profil
                  profile={profile}
                  onSaveProfile={handleSaveProfile}
                  levelInfo={levelInfo}
                  badges={badges}
                  statsSummary={{
                    consultedCount: consulted.length,
                    completedResourcesCount: completedResources.length,
                    favoritesCount: favorites.length,
                    completedTasksCount,
                    pomodoroSessions: pomodoro.completedSessions,
                    passedQuizzesCount: xpState.passedQuizCategories.length,
                  }}
                  theme={theme}
                  onToggleTheme={() =>
                    setTheme((prev) => (prev === "dark" ? "light" : "dark"))
                  }
                  onResetDemoData={handleResetDemoData}
                />
              }
            />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}

export default App;
