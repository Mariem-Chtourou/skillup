import avatar1 from "../assets/avatar-1.svg";
import avatar2 from "../assets/avatar-2.svg";
import avatar3 from "../assets/avatar-3.svg";
import avatar4 from "../assets/avatar-4.svg";
import avatar5 from "../assets/avatar-5.svg";
import avatar6 from "../assets/avatar-6.svg";

export const AVATAR_OPTIONS = [
  { id: "avatar-1", label: "Violet Scholar", src: avatar1 },
  { id: "avatar-2", label: "Campus Classic", src: avatar2 },
  { id: "avatar-3", label: "Tech Glasses", src: avatar3 },
  { id: "avatar-4", label: "Mint Focus", src: avatar4 },
  { id: "avatar-5", label: "Creative Mind", src: avatar5 },
  { id: "avatar-6", label: "Graduate Cap", src: avatar6 },
];

export function getTodayDayKey() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getInitialProfile() {
  return {
    nom: "Mariem Chtourou",
    email: "mariem.chtourou@iit.ens.tn",
    filiere: "3ème Licence GLSI",
    avatar: avatar5,
    weeklyGoalHours: 6,
    preferredLevel: "Intermediate",
    defaultBeginnerAI: false,
    notificationsEnabled: true,
  };
}

export function getInitialTasks() {
  const today = new Date().toISOString().slice(0, 10);
  const inTwoDays = new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10);
  const inFourDays = new Date(Date.now() + 4 * 86400000).toISOString().slice(0, 10);

  return [
    {
      id: 101,
      titre: "Réviser le Chapitre 4 : State, Événements & Hooks",
      description: "Revoir useState, useEffect et les bonnes pratiques d'immutabilité.",
      dateLimite: today,
      priorite: "High",
      estTerminee: true,
      xpAwarded: true,
    },
    {
      id: 102,
      titre: "Maîtriser React Router v6 & Routes Imbriquées",
      description: "Pratiquer BrowserRouter, NavLink, Outlet et useParams.",
      dateLimite: inTwoDays,
      priorite: "High",
      estTerminee: false,
      xpAwarded: false,
    },
    {
      id: 103,
      titre: "Faire le quiz JavaScript ES6+ & Axios",
      description: "Objectif : obtenir au moins 80% de réussite.",
      dateLimite: inFourDays,
      priorite: "Medium",
      estTerminee: false,
      xpAwarded: false,
    },
  ];
}

export function getInitialPlannerSessions() {
  return [
    {
      id: "plan-1",
      matiere: "React",
      jour: "Lundi",
      heure: "18:00",
      dureeMinutes: 60,
      objectif: "Hooks avancés & composants contrôlés",
    },
    {
      id: "plan-2",
      matiere: "JavaScript",
      jour: "Mercredi",
      heure: "17:30",
      dureeMinutes: 45,
      objectif: "Promises, async/await et Axios",
    },
    {
      id: "plan-3",
      matiere: "Python",
      jour: "Vendredi",
      heure: "16:00",
      dureeMinutes: 60,
      objectif: "Structures de données et fichiers JSON",
    },
    {
      id: "plan-4",
      matiere: "Cybersécurité",
      jour: "Samedi",
      heure: "10:30",
      dureeMinutes: 50,
      objectif: "Prévention XSS, SQLi et CORS",
    },
  ];
}

export function getInitialConsulted() {
  const now = Date.now();
  return [
    {
      resourceId: "react-state-hooks",
      lastVisitedAt: new Date(now - 3600 * 1000 * 4).toISOString(),
      progressPercent: 100,
      checkedSections: [0, 1],
    },
    {
      resourceId: "react-router-spa",
      lastVisitedAt: new Date(now - 3600 * 1000 * 1).toISOString(),
      progressPercent: 60,
      checkedSections: [0],
    },
  ];
}

export function getInitialFavorites() {
  return ["react-state-hooks", "js-async-fetch-axios"];
}

export function getInitialCompletedResources() {
  return ["react-state-hooks"];
}

export function getInitialPomodoro() {
  return {
    completedSessions: 1,
    totalFocusMinutes: 25,
  };
}

export function getInitialPomodoroRuntime() {
  return {
    mode: "focus",
    secondsLeft: 25 * 60,
    isRunning: false,
    targetEndMs: null,
    cycleProgress: 1,
  };
}

export function getInitialQuizHistory() {
  return [
    {
      id: "quiz-init-1",
      category: "HTML",
      score: 4,
      total: 5,
      percentage: 80,
      passed: true,
      date: new Date(Date.now() - 86400000).toISOString(),
    },
  ];
}

export function getInitialXpState() {
  // Exactement aligné avec les actions initiales ci-dessus :
  // 2 ressources consultées (+10 XP), 1 tâche terminée (+10 XP),
  // 1 session Pomodoro (+15 XP), 1 quiz réussi (+20 XP) = 55 XP
  return {
    totalXp: 55,
    consultedIds: ["react-state-hooks", "react-router-spa"],
    completedRewardedIds: ["react-state-hooks"],
    completedTaskIds: [101],
    passedQuizCategories: ["HTML"],
  };
}

export function getInitialWeeklyMinutes() {
  // Les valeurs de démonstration couvrent les sept derniers jours.
  const sampleMinutes = [45, 30, 55, 25, 40, 20, 15];
  const today = new Date();
  return Object.fromEntries(
    sampleMinutes.map((minutes, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (6 - index));
      return [getDateKey(date), minutes];
    }),
  );
}

export function normalizeWeeklyMinutes(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return getInitialWeeklyMinutes();
  }

  const entries = Object.entries(value);
  if (entries.every(([key]) => /^\d{4}-\d{2}-\d{2}$/.test(key))) {
    return value;
  }

  const weekdayIndexes = {
    Dim: 0,
    Lun: 1,
    Mar: 2,
    Mer: 3,
    Jeu: 4,
    Ven: 5,
    Sam: 6,
  };
  const today = new Date();
  return entries.reduce((normalized, [weekday, minutes]) => {
    const weekdayIndex = weekdayIndexes[weekday];
    if (weekdayIndex === undefined) return normalized;

    const date = new Date(today);
    const daysAgo = (today.getDay() - weekdayIndex + 7) % 7;
    date.setDate(today.getDate() - daysAgo);
    normalized[getDateKey(date)] = Math.max(0, Number(minutes) || 0);
    return normalized;
  }, {});
}

export function getInitialActivityLog() {
  const now = Date.now();
  return [
    {
      id: "act-1",
      type: "resource",
      title: "Ressource consultée : Routage SPA avec React Router v6",
      xp: 5,
      timestamp: new Date(now - 3600 * 1000).toISOString(),
      read: false,
    },
    {
      id: "act-2",
      type: "pomodoro",
      title: "Session Pomodoro Focus terminée (25 min)",
      xp: 15,
      timestamp: new Date(now - 3600 * 1000 * 3).toISOString(),
      read: false,
    },
    {
      id: "act-3",
      type: "task",
      title: "Tâche terminée : Réviser le Chapitre 4 : State, Événements & Hooks",
      xp: 10,
      timestamp: new Date(now - 3600 * 1000 * 6).toISOString(),
      read: true,
    },
    {
      id: "act-4",
      type: "quiz",
      title: "Quiz HTML réussi avec 80% (4/5)",
      xp: 20,
      timestamp: new Date(now - 86400000).toISOString(),
      read: true,
    },
  ];
}

export function getInitialChats() {
  return [
    {
      id: "chat-welcome",
      title: "Comprendre useEffect & Hooks",
      createdAt: new Date().toISOString(),
      messages: [
        {
          id: "msg-welcome-1",
          role: "assistant",
          mode: "system",
          content:
            "Bonjour ! Je suis ton assistant pédagogique SkillUp. Pose-moi une question sur HTML, CSS, React, JavaScript, Python, Java, l'IA ou tes révisions, ou active le mode « Explain Like I'm a Beginner » pour des explications ultra-simples.",
          timestamp: new Date().toISOString(),
        },
      ],
    },
  ];
}
