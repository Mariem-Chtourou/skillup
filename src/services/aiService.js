import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

/**
 * Vérifie si le serveur backend Node.js/Express est joignable et si une clé IA est configurée.
 */
export async function checkBackendHealth() {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/health`, {
      timeout: 4000,
    });
    return { online: true, ...response.data };
  } catch {
    return {
      online: false,
      aiConfigured: false,
      provider: "offline",
      model: "",
    };
  }
}

/**
 * Envoie une question pédagogique au backend Express via Axios.
 * Le backend gère la clé secrète (.env) et l'appel à l'API IA (ou le mode démo explicite).
 */
export async function askAssistant({
  message,
  history = [],
  beginnerMode = false,
  actionType = "general",
  resourceContext = "",
}) {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/api/assistant`,
      {
        message,
        history,
        beginnerMode,
        actionType,
        resourceContext,
      },
      { timeout: 30000 },
    );

    if (!response?.data || typeof response.data.reply !== "string") {
      throw new Error(
        "Le serveur a renvoyé une réponse invalide. Veuillez réessayer.",
      );
    }

    return response.data;
  } catch (error) {
    if (error.response?.data?.error) {
      throw new Error(error.response.data.error);
    }
    if (error.code === "ECONNABORTED") {
      throw new Error(
        "Le délai d'attente de l'assistant a expiré. Veuillez réessayer.",
      );
    }
    if (!error.response) {
      throw new Error(
        "Impossible de joindre le backend SkillUp (http://localhost:5000). Vérifiez que le serveur Node.js/Express est bien lancé.",
      );
    }
    throw new Error(
      "Une erreur inattendue est survenue lors de la communication avec l'assistant.",
    );
  }
}
