import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Charge toujours backend/.env même si le serveur est lancé depuis le dossier racine
dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const DEFAULT_GEMINI_MODEL = "gemini-3.8-flash";

const allowedOrigins = [
  process.env.FRONTEND_ORIGIN || "http://localhost:5173",
  "http://localhost:4173",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:4173",
];

function isAllowedOrigin(origin) {
  if (!origin) return true;
  if (allowedOrigins.includes(origin)) return true;
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);
}

app.use(
  cors({
    origin(origin, callback) {
      if (isAllowedOrigin(origin)) {
        callback(null, true);
      } else {
        callback(null, false);
      }
    },
  }),
);
app.use(express.json({ limit: "1mb" }));

/**
 * Détecte le fournisseur IA configuré via les variables d'environnement (.env).
 * Aucune clé n'est jamais envoyée ou exposée côté frontend.
 */
function getConfiguredProvider() {
  const preferred = (process.env.AI_PROVIDER || "").trim().toLowerCase();
  const geminiKey = (process.env.GEMINI_API_KEY || "").trim();
  const groqKey = (process.env.GROQ_API_KEY || "").trim();
  const openaiKey = (process.env.OPENAI_API_KEY || "").trim();
  const geminiModel = (process.env.GEMINI_MODEL || "").trim() || DEFAULT_GEMINI_MODEL;

  if (preferred === "gemini" && geminiKey) {
    return {
      provider: "gemini",
      apiKey: geminiKey,
      model: geminiModel,
    };
  }
  if (preferred === "groq" && groqKey) {
    return {
      provider: "groq",
      apiKey: groqKey,
      model: (process.env.GROQ_MODEL || "").trim() || "llama-3.3-70b-versatile",
    };
  }
  if (preferred === "openai" && openaiKey) {
    return {
      provider: "openai",
      apiKey: openaiKey,
      model: (process.env.OPENAI_MODEL || "").trim() || "gpt-4o-mini",
    };
  }

  if (geminiKey) {
    return {
      provider: "gemini",
      apiKey: geminiKey,
      model: geminiModel,
    };
  }
  if (groqKey) {
    return {
      provider: "groq",
      apiKey: groqKey,
      model: (process.env.GROQ_MODEL || "").trim() || "llama-3.3-70b-versatile",
    };
  }
  if (openaiKey) {
    return {
      provider: "openai",
      apiKey: openaiKey,
      model: (process.env.OPENAI_MODEL || "").trim() || "gpt-4o-mini",
    };
  }

  return null;
}

/**
 * Normalise l'historique pour Gemini : doit commencer par "user" et alterner user / model.
 */
function buildGeminiContents(sanitizedHistory, cleanMessage) {
  const contents = [];

  for (const item of sanitizedHistory) {
    const role = item.role === "assistant" ? "model" : "user";
    const text = item.content.trim();
    if (!text) continue;

    if (contents.length === 0 && role === "model") {
      continue;
    }

    const previous = contents[contents.length - 1];
    if (previous && previous.role === role) {
      previous.parts[0].text += `\n\n${text}`;
    } else {
      contents.push({ role, parts: [{ text }] });
    }
  }

  const last = contents[contents.length - 1];
  if (last && last.role === "user") {
    last.parts[0].text += `\n\n${cleanMessage}`;
  } else {
    contents.push({ role: "user", parts: [{ text: cleanMessage }] });
  }

  return contents;
}

/**
 * Construit le prompt système pédagogique adapté au mode Débutant et au type d'action.
 */
function buildSystemPrompt({ beginnerMode, actionType, resourceContext }) {
  const actionInstructions = {
    explain:
      "Donne une explication claire, structurée et progressive du concept demandé.",
    example:
      "Concentre-toi sur un ou deux exemples pratiques concrets et commentés ligne par ligne.",
    summary:
      "Produis un résumé synthétique structuré en points clés faciles à réviser avant un examen.",
    exercise:
      "Propose un mini-exercice pratique avec énoncé clair, indices et correction détaillée à la fin.",
    correction:
      "Analyse attentivement le code ou la réponse fournie, identifie les erreurs et propose la version corrigée.",
    general:
      "Réponds de manière pédagogique, précise et bienveillante en français.",
  };

  const parts = [
    "Tu es l'assistant pédagogique intelligent de SkillUp, destiné à des étudiants en informatique (licence / génie logiciel).",
    actionInstructions[actionType] || actionInstructions.general,
  ];

  if (beginnerMode) {
    parts.push(
      "MODE EXPLAIN LIKE I'M A BEGINNER ACTIVÉ : utilise un langage très simple, des analogies de la vie quotidienne, zéro jargon non expliqué, et des étapes courtes et rassurantes.",
    );
  }

  if (resourceContext && typeof resourceContext === "string") {
    parts.push(`Contexte de la ressource en cours d'étude : ${resourceContext}`);
  }

  return parts.join("\n\n");
}

/**
 * Génère une réponse pédagogique structurée en mode démonstration
 * lorsque aucune clé API réelle n'est configurée dans backend/.env.
 */
function buildDemoResponse({ message, beginnerMode, actionType, resourceContext }) {
  const q = message.toLowerCase();
  const intro = beginnerMode
    ? "Mode Démonstration (Explain Like I'm a Beginner) — Voici une explication simple sans jargon :"
    : "Mode Démonstration — Voici une réponse pédagogique structurée :";

  let body = "";

  if (q.includes("useeffect") || q.includes("effet")) {
    body = beginnerMode
      ? `Imagine que ton composant React est un magasin.\n- L'affichage (JSX), c'est la vitrine.\n- useEffect, c'est ce que le gérant fait juste après l'ouverture : appeler un fournisseur (API), démarrer une horloge (setInterval) ou lire un cahier (localStorage).\n\nLes 3 cas du tableau de dépendances :\n1. [] : s'exécute une seule fois au montage.\n2. [variable] : s'exécute au montage et à chaque changement de variable.\n3. Sans tableau : s'exécute après chaque rendu (à éviter pour les appels API).\n\nN'oublie jamais la fonction de nettoyage return () => clearInterval(timer) pour éviter les fuites mémoire !`
      : `Le Hook useEffect gère les effets de bord après le rendu du composant :\n1. Appels API REST (fetch / axios) au montage avec [].\n2. Synchronisation avec localStorage avec [state].\n3. Nettoyage (cleanup) via la fonction retournée pour stopper un timer ou un abonnement.\n\nExemple :\nuseEffect(() => {\n  const timer = setInterval(() => setSec((s) => s + 1), 1000);\n  return () => clearInterval(timer);\n}, []);`;
  } else if (q.includes("props") || q.includes("state")) {
    body = beginnerMode
      ? `Pense à une recette de cuisine :\n- Les Props, ce sont les ingrédients qu'on te donne depuis l'extérieur (le parent). Tu ne peux pas les modifier directement : ils sont en lecture seule.\n- Le State, c'est ton propre carnet de notes interne (ex : compteur de clics, texte tapé). Quand tu le mets à jour avec son setter (setState), React réactualise automatiquement l'écran.`
      : `Différence clé entre Props et State en React :\n• Props : transmises du parent vers l'enfant (flux unidirectionnel), strictement en lecture seule.\n• State (useState) : mémoire locale et privée du composant. Toute modification doit passer par le setter (setValeur) en respectant l'immutabilité ([...liste], .map(), .filter()).`;
  } else if (q.includes("flexbox") || q.includes("grid") || q.includes("css")) {
    body = beginnerMode
      ? `• Flexbox, c'est comme ranger des livres sur UNE seule étagère (une ligne ou une colonne).\n• CSS Grid, c'est comme un casier à deux dimensions (lignes ET colonnes en même temps).\n\nAstuce : utilise Flexbox pour ton Header ou tes boutons, et Grid pour ta grille de cartes de cours !`
      : `Comparatif Flexbox vs CSS Grid :\n• Flexbox (1D) : idéal pour aligner des éléments sur un axe (navbar, groupes de boutons, cartes en ligne) avec justify-content et align-items.\n• CSS Grid (2D) : idéal pour des grilles complètes avec repeat(auto-fill, minmax(290px, 1fr)) et gap.`;
  } else if (q.includes("html") || q.includes("sémantique") || q.includes("semantique")) {
    body = `Bonnes pratiques HTML5 :\n• Utilise <header>, <nav>, <main>, <article> et <footer> plutôt que des <div> partout.\n• Relie toujours <label htmlFor="id"> à <input id="id">.\n• Ajoute alt="..." sur chaque <img> et aria-label sur les boutons icônes.`;
  } else if (q.includes("router") || q.includes("route") || q.includes("outlet") || q.includes("useparams")) {
    body = `React Router v6 permet de créer une Single Page Application (SPA) sans rechargement de page :\n• <BrowserRouter> enveloppe l'application dans main.jsx.\n• <Routes> et <Route> associent un chemin URL à un composant.\n• <NavLink> ajoute l'état isActive pour styliser le lien actif.\n• <Outlet /> sert d'emplacement dynamique dans un Layout parent.\n• useParams() extrait les paramètres dynamiques (ex : /ressources/:id) et useNavigate() déclenche une redirection programmée.`;
  } else if (q.includes("axios") || q.includes("fetch") || q.includes("api") || q.includes("rest")) {
    body = `Consommation d'API REST en React :\n• Avec fetch(), il faut vérifier if (!response.ok) puis convertir via await response.json().\n• Avec Axios, response.data contient déjà le JSON parsé et toute réponse HTTP hors 2xx déclenche directement le bloc catch.\n• Pense toujours à gérer les 3 états UX : loading (chargement), error (message clair) et data (affichage).`;
  } else if (q.includes("python") || q.includes("liste") || q.includes("boucle") || q.includes("fonction")) {
    body = beginnerMode
      ? `En Python, une liste est comme un sac à dos numéroté où tu ranges des éléments dans l'ordre : notes = [14, 16, 12].\nUne boucle for te permet de regarder chaque élément un par un sans te répéter :\nfor note in notes:\n    print(note)\n\nMini-exercice : affiche uniquement les notes >= 10 avec [n for n in notes if n >= 10].`
      : `Rappel Python essentiel :\n• Listes : structures ordonnées et mutables ([a, b, c]), compréhensions de listes [x * 2 for x in nums].\n• Dictionnaires : paires clé/valeur ({"nom": "Amira", "niveau": "GLSI 3"}) avec .get().\n• Fichiers : utilisez toujours with open(..., encoding="utf-8") pour fermer proprement.`;
  } else if (q.includes("java") || q.includes("stream") || q.includes("poo")) {
    body = `Notions clés en Java :\n• Encapsulation : attributs private + getters/setters validés.\n• Interfaces : contrat de méthodes implémenté par plusieurs classes.\n• Streams (Java 8+) : .stream().filter(...).map(...).toList() sans modifier la liste d'origine.`;
  } else if (q.includes("data") || q.includes("pandas") || q.includes("ia") || q.includes("machine learning")) {
    body = `Repères Data Science & IA :\n• Toujours explorer et nettoyer le dataset avant l'entraînement (isna, fillna, suppression des doublons).\n• Séparer train/test pour vérifier la généralisation et détecter l'overfitting.\n• Pour les LLM (Gemini, OpenAI...), passer impérativement par un backend Node.js/Express pour protéger la clé API.`;
  } else if (q.includes("cyber") || q.includes("xss") || q.includes("sql") || q.includes("sécurité") || q.includes("securite")) {
    body = `Bonnes pratiques fondamentales de cybersécurité web :\n1. Ne jamais stocker de clé API secrète dans le frontend React : passez toujours par un backend Node.js/Express avec .env.\n2. Valider et échapper toutes les entrées utilisateur côté client ET côté serveur (prévention XSS et injection SQL).\n3. Utiliser HTTPS, CORS configuré proprement et des requêtes paramétrées.`;
  } else {
    const contextHint = resourceContext ? ` (à propos de « ${resourceContext} »)` : "";
    const actionTemplates = {
      explain: `Explication structurée${contextHint} pour « ${message} » :\n1. Définition : identifie le rôle exact du concept dans l'application.\n2. Mécanisme : observe les données en entrée, le traitement appliqué et le rendu obtenu.\n3. Piège classique : vérifie les cas limites (valeurs vides, immutabilité, nettoyage d'effets).`,
      example: `Exemple pratique${contextHint} pour « ${message} » :\n• Crée un petit composant ou une fonction isolée avec 1 état local et 1 événement utilisateur.\n• Vérifie que la mise à jour passe par un setter immuable et affiche le résultat dans le DOM.`,
      summary: `Fiche résumé examen${contextHint} — « ${message} » :\n• Point 1 : comprendre l'objectif et le flux de données.\n• Point 2 : appliquer la syntaxe standard sans mutation directe.\n• Point 3 : gérer chargement, erreurs et persistance.`,
      exercise: `Mini-exercice guidé${contextHint} :\nÉnoncé : implémente une petite fonctionnalité liée à « ${message} » qui valide une saisie non vide, met à jour la liste affichée et persiste le résultat.\nIndice : utilise useState + map/filter + un handler onSubmit avec e.preventDefault().`,
      correction: `Grille de correction rapide${contextHint} :\n1. Vérifie qu'aucun Hook n'est dans un if ou une boucle.\n2. Vérifie que onClick={fn} ne possède pas de parenthèses superflues.\n3. Vérifie les clés key uniques dans chaque .map() et la gestion des erreurs try/catch.`,
      general: `Réponse pédagogique${contextHint} pour ta question : « ${message} »\n\n1. Idée centrale : décompose le problème en petits blocs simples (entrée → traitement → sortie).\n2. Application pratique : teste chaque étape dans un petit exemple isolé avant de l'intégrer dans ton projet complet.\n3. Réflexe soutenance : sois capable d'expliquer pourquoi tu utilises chaque Hook, route ou fonction.`,
    };
    body = `${actionTemplates[actionType] || actionTemplates.general}\n\nAstuce : renseigne une clé API (Gemini, Groq ou OpenAI) dans backend/.env pour obtenir des réponses générées en direct sur n'importe quel sujet.`;
  }

  return `${intro}\n\n${body}`;
}

app.get("/api/health", (_req, res) => {
  const config = getConfiguredProvider();
  res.json({
    status: "ok",
    aiConfigured: Boolean(config),
    provider: config ? config.provider : "demo",
    model: config ? config.model : "mode-demonstration",
  });
});

app.post("/api/assistant", async (req, res) => {
  try {
    const {
      message,
      history = [],
      beginnerMode = false,
      actionType = "general",
      resourceContext = "",
    } = req.body || {};

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "La question ne peut pas être vide.",
      });
    }

    const cleanMessage = message.trim();
    const providerConfig = getConfiguredProvider();

    // Aucune clé API configurée -> Mode Démonstration clairement identifié
    if (!providerConfig) {
      const demoReply = buildDemoResponse({
        message: cleanMessage,
        beginnerMode: Boolean(beginnerMode),
        actionType,
        resourceContext,
      });

      return res.json({
        reply: demoReply,
        mode: "demo",
        provider: "demo",
        model: "local-demo",
        notice:
          "Mode démonstration actif : aucune clé API réelle n'est configurée dans backend/.env.",
      });
    }

    const systemPrompt = buildSystemPrompt({
      beginnerMode: Boolean(beginnerMode),
      actionType,
      resourceContext,
    });

    const sanitizedHistory = Array.isArray(history)
      ? history
          .filter(
            (item) =>
              item &&
              (item.role === "user" || item.role === "assistant") &&
              typeof item.content === "string" &&
              item.content.trim(),
          )
          .slice(-8)
      : [];

    let replyText = "";

    if (providerConfig.provider === "gemini") {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        providerConfig.model,
      )}:generateContent`;

      const contents = buildGeminiContents(sanitizedHistory, cleanMessage);

      const aiResponse = await axios.post(
        endpoint,
        {
          systemInstruction: {
            parts: [{ text: systemPrompt }],
          },
          contents,
          generationConfig: {
            temperature: 0.6,
            maxOutputTokens: 1200,
          },
        },
        {
          headers: {
            "x-goog-api-key": providerConfig.apiKey,
            "Content-Type": "application/json",
          },
          timeout: 25000,
        },
      );

      const candidate = aiResponse?.data?.candidates?.[0];
      replyText =
        candidate?.content?.parts
          ?.map((part) => part.text || "")
          .join("\n")
          .trim() || "";

      if (!replyText && candidate?.finishReason === "SAFETY") {
        return res.status(400).json({
          error:
            "La requête a été bloquée par les filtres de sécurité du modèle Gemini. Reformulez votre question.",
        });
      }
    } else {
      const endpoint =
        providerConfig.provider === "groq"
          ? "https://api.groq.com/openai/v1/chat/completions"
          : "https://api.openai.com/v1/chat/completions";

      const messages = [
        { role: "system", content: systemPrompt },
        ...sanitizedHistory.map((item) => ({
          role: item.role,
          content: item.content,
        })),
        { role: "user", content: cleanMessage },
      ];

      const aiResponse = await axios.post(
        endpoint,
        {
          model: providerConfig.model,
          messages,
          temperature: 0.6,
          max_tokens: 1200,
        },
        {
          headers: {
            Authorization: `Bearer ${providerConfig.apiKey}`,
            "Content-Type": "application/json",
          },
          timeout: 25000,
        },
      );

      replyText =
        aiResponse?.data?.choices?.[0]?.message?.content?.trim() || "";
    }

    if (!replyText) {
      return res.status(502).json({
        error:
          "Réponse invalide ou vide reçue depuis le fournisseur d'intelligence artificielle.",
      });
    }

    return res.json({
      reply: replyText,
      mode: "ai",
      provider: providerConfig.provider,
      model: providerConfig.model,
    });
  } catch (error) {
    const status = error.response?.status || 502;
    const providerMessage =
      error.response?.data?.error?.message ||
      error.message ||
      "Erreur inconnue du service IA.";

    console.error("Erreur backend /api/assistant :", providerMessage);

    return res.status(status >= 400 && status < 600 ? status : 502).json({
      error: `Impossible de contacter le service IA (${providerMessage}). Vérifiez votre clé API dans backend/.env ou votre connexion réseau.`,
    });
  }
});

app.listen(PORT, () => {
  const providerConfig = getConfiguredProvider();
  console.log(
    `[SkillUp Backend] Serveur démarré sur http://localhost:${PORT} (${
      providerConfig
        ? `IA réelle configurée : ${providerConfig.provider}`
        : "Mode démonstration sans clé API"
    })`,
  );
});
