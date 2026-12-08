export const STORAGE_KEYS = {
  PROFILE: "skillup_profile_v1",
  FAVORITES: "skillup_favorites_v1",
  CONSULTED: "skillup_consulted_v1",
  COMPLETED_RESOURCES: "skillup_completed_resources_v1",
  TASKS: "skillup_tasks_v1",
  POMODORO: "skillup_pomodoro_v1",
  POMODORO_RUNTIME: "skillup_pomodoro_runtime_v1",
  PLANNER: "skillup_planner_v1",
  QUIZ_HISTORY: "skillup_quiz_history_v1",
  XP_STATE: "skillup_xp_state_v1",
  WEEKLY_MINUTES: "skillup_weekly_minutes_v1",
  ACTIVITY_LOG: "skillup_activity_log_v1",
  CHATS: "skillup_chats_v1",
  THEME: "skillup_theme_v1",
};

/**
 * Lit une donnée JSON depuis localStorage en toute sécurité.
 * Si la clé n'existe pas ou contient un JSON invalide, retourne getFallback().
 */
export function loadFromStorage(key, getFallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) {
      return typeof getFallback === "function" ? getFallback() : getFallback;
    }
    return JSON.parse(raw);
  } catch (error) {
    console.warn(`Impossible de lire ${key} depuis localStorage :`, error);
    return typeof getFallback === "function" ? getFallback() : getFallback;
  }
}

/**
 * Sauvegarde une donnée en JSON dans localStorage.
 */
export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Impossible d'enregistrer ${key} dans localStorage :`, error);
  }
}

/**
 * Supprime toutes les clés SkillUp enregistrées dans localStorage.
 */
export function clearAllSkillUpStorage() {
  Object.values(STORAGE_KEYS).forEach((key) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.warn(`Erreur lors de la suppression de ${key} :`, error);
    }
  });
}
