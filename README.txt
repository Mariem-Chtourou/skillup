========================================================
SKILLUP — PLATEFORME INTELLIGENTE D'APPRENTISSAGE
Projet React.js (3ème Licence GLSI — IIT Sfax)
========================================================

Auteur / Étudiante : Rayhan Hammi (à personnaliser selon le binôme)

1. INSTALLATION DES DÉPENDANCES
--------------------------------
Dans le dossier principal skillup/ :
  npm install
  (ou sous Windows PowerShell restreint : npm.cmd install)

Dans le dossier skillup/backend/ :
  cd backend
  npm install

2. CONFIGURATION DE L'ASSISTANT IA (OPTIONNEL)
----------------------------------------------
- Copier backend/.env.example vers backend/.env
- Renseigner GEMINI_API_KEY (modèle par défaut : gemini-3.8-flash), GROQ_API_KEY ou OPENAI_API_KEY dans backend/.env
- Si aucune clé n'est fournie, le backend répond en Mode Démonstration identifié.

3. LANCEMENT DU PROJET
----------------------
Terminal 1 (Backend Node.js/Express sur http://localhost:5000) :
  cd backend
  npm start

Terminal 2 (Frontend React Vite sur http://localhost:5173) :
  npm run dev

4. BUILD DE PRODUCTION & VÉRIFICATION
-------------------------------------
  npm run lint
  npm run build
