export const XP_REWARDS = {
  CONSULT_RESOURCE: 5,
  COMPLETE_TASK: 10,
  POMODORO_SESSION: 15,
  PASS_QUIZ: 20,
};

const XP_PER_LEVEL = 50;

const LEVEL_TITLES = [
  "Apprenti",
  "Explorateur",
  "Pratiquant",
  "Confirmé",
  "Expert SkillUp",
  "Maître SkillUp",
];

/**
 * Calcule le niveau actuel, le rang et la progression vers le niveau suivant.
 */
export function getLevelInfo(totalXp) {
  const safeXp = Math.max(0, Number(totalXp) || 0);
  const level = Math.floor(safeXp / XP_PER_LEVEL) + 1;
  const currentLevelXp = safeXp % XP_PER_LEVEL;
  const xpToNext = XP_PER_LEVEL - currentLevelXp;
  const progressPercent = Math.round((currentLevelXp / XP_PER_LEVEL) * 100);
  const rank =
    LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)] || "Maître SkillUp";

  return {
    level,
    rank,
    totalXp: safeXp,
    currentLevelXp,
    xpPerLevel: XP_PER_LEVEL,
    xpToNext,
    progressPercent,
  };
}

/**
 * Évalue dynamiquement les badges à partir des données réelles de l'application.
 */
export function evaluateBadges({
  consultedCount,
  completedTasksCount,
  pomodoroSessions,
  quizHistory,
  completedCategoriesCount = 0,
}) {
  const totalActions =
    consultedCount +
    completedTasksCount +
    pomodoroSessions +
    quizHistory.length;

  const bestQuizPercentage = quizHistory.reduce(
    (max, item) => Math.max(max, Number(item.percentage) || 0),
    0,
  );

  return [
    {
      id: "first-step",
      name: "First Step",
      description: "Réaliser votre première action d'apprentissage sur SkillUp.",
      conditionLabel: "1ère activité validée",
      unlocked: totalActions >= 1,
      progress: Math.min(totalActions, 1),
      target: 1,
    },
    {
      id: "focus-master",
      name: "Focus Master",
      description: "Compléter 2 sessions Pomodoro Focus de 25 minutes.",
      conditionLabel: `${Math.min(pomodoroSessions, 2)} / 2 sessions Focus`,
      unlocked: pomodoroSessions >= 2,
      progress: Math.min(pomodoroSessions, 2),
      target: 2,
    },
    {
      id: "quiz-champion",
      name: "Quiz Champion",
      description: "Obtenir au moins 80% de réussite à un quiz.",
      conditionLabel: `Meilleur score : ${bestQuizPercentage}% (objectif 80%)`,
      unlocked: bestQuizPercentage >= 80,
      progress: Math.min(bestQuizPercentage, 80),
      target: 80,
    },
    {
      id: "bookworm",
      name: "Bookworm",
      description: "Consulter au moins 5 ressources pédagogiques.",
      conditionLabel: `${Math.min(consultedCount, 5)} / 5 ressources`,
      unlocked: consultedCount >= 5,
      progress: Math.min(consultedCount, 5),
      target: 5,
    },
    {
      id: "task-sprinter",
      name: "Organisé",
      description: "Terminer au moins 3 tâches dans votre To-Do List de révision.",
      conditionLabel: `${Math.min(completedTasksCount, 3)} / 3 tâches terminées`,
      unlocked: completedTasksCount >= 3,
      progress: Math.min(completedTasksCount, 3),
      target: 3,
    },
    {
      id: "polyvalent",
      name: "Polyvalent",
      description: "Terminer des ressources dans au moins 3 catégories différentes.",
      conditionLabel: `${Math.min(completedCategoriesCount, 3)} / 3 catégories`,
      unlocked: completedCategoriesCount >= 3,
      progress: Math.min(completedCategoriesCount, 3),
      target: 3,
    },
  ];
}
