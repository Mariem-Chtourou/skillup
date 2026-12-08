# SkillUp — Learn Smarter, Grow Faster

Plateforme intelligente d'apprentissage développée avec **React (Vite)**, **React Router v6**, **Axios**, **Recharts** et un backend **Node.js / Express** pour l'assistant pédagogique IA.

---

## Architecture du projet

```text
skillup/
├── backend/
│   ├── .env.example          # Exemple de variables d'environnement serveur
│   ├── package.json          # Dépendances backend (express, cors, dotenv, axios)
│   └── server.js             # API Express (/api/health, /api/assistant)
├── src/
│   ├── assets/               # Illustrations SVG de cours et avatars locaux
│   ├── components/           # Composants réutilisables (Sidebar, Header, ResourceCard, StatCard, BadgeList, TodoSection, PomodoroTimer, WeeklyPlanner)
│   ├── data/                 # Données initiales, 18 ressources (9 catégories), 25 questions de quiz
│   ├── layouts/              # MainLayout avec Sidebar, Header et <Outlet />
│   ├── pages/                # Dashboard, Ressources, ResourceDetail, Favoris, Revisions, AssistantIA, Quiz, Profil, NotFound
│   ├── services/             # storageService, gamificationService, aiService, openLibraryService
│   ├── styles/               # global.css (palette #101B3A, #1D2D50, #7566E8, #EEEAFE)
│   ├── App.jsx               # État centralisé, persistance localStorage, routage SPA
│   └── main.jsx              # Point d'entrée avec BrowserRouter
├── .env.example              # Exemple de configuration frontend (VITE_API_URL)
├── index.html
├── package.json
└── vite.config.js
```

---

## Installation & Lancement

### 1. Installer les dépendances

Depuis le dossier `skillup/` :

```bash
# Frontend React + Vite
npm install

# Backend Node.js + Express
cd backend
npm install
cd ..
```

*(Sous Windows PowerShell si l'exécution de scripts `.ps1` est bloquée, utilisez `npm.cmd install`.)*

### 2. Configurer l'Assistant IA (Backend `.env`)

1. Copiez `backend/.env.example` vers `backend/.env` :
   ```bash
   cp backend/.env.example backend/.env
   ```
2. Renseignez une clé API (Google Gemini recommandée, Groq ou OpenAI) dans `backend/.env` :
   ```env
   PORT=5000
   AI_PROVIDER=gemini
   GEMINI_API_KEY=votre_cle_api_ici
   GEMINI_MODEL=gemini-3.8-flash
   ```
3. **Sans clé API** : le backend fonctionne en **Mode Démonstration clairement identifié** dans l'interface, sans jamais prétendre provenir d'une IA réelle.

> **Sécurité :** Aucune clé API secrète n'est placée dans le frontend React. Tous les appels passent par `React → Axios → Express (/api/assistant) → API IA`.

### 3. Lancer l'application

Ouvrez deux terminaux :

**Terminal 1 — Backend Express (port 5000) :**
```bash
cd skillup/backend
npm start
```

**Terminal 2 — Frontend Vite (port 5173) :**
```bash
cd skillup
npm run dev
```

Puis ouvrez **http://localhost:5173** dans votre navigateur.

---

## Commandes utiles

- `npm run dev` : lance le serveur de développement Vite.
- `npm run build` : génère le build de production optimisé dans `dist/`.
- `npm run lint` : vérifie la qualité du code avec ESLint.
- `npm run preview` : prévisualise le build de production.
