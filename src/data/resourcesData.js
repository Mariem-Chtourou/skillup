import webImg from "../assets/course-web.svg";
import htmlCssImg from "../assets/course-htmlcss.svg";
import jsImg from "../assets/course-js.svg";
import reactImg from "../assets/course-react.svg";
import pythonImg from "../assets/course-python.svg";
import javaImg from "../assets/course-java.svg";
import aiImg from "../assets/course-ai.svg";
import cyberImg from "../assets/course-cyber.svg";
import dsImg from "../assets/course-datascience.svg";

export const RESOURCE_CATEGORIES = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Python",
  "Java",
  "Intelligence artificielle",
  "Cybersécurité",
  "Data Science",
  "Développement Web",
];

export const RESOURCE_LEVELS = ["Beginner", "Intermediate", "Advanced"];

export const resourcesData = [
  {
    id: "html-semantique-accessibilite",
    title: "HTML5 Sémantique & Accessibilité Web",
    shortDescription:
      "Structurer une page web moderne avec <header>, <main>, <article>, <section>, les attributs ARIA et les bonnes pratiques d'accessibilité.",
    category: "HTML",
    level: "Beginner",
    durationMinutes: 30,
    durationLabel: "30 min",
    author: "Atelier Web — SkillUp",
    image: htmlCssImg,
    officialDocUrl: "https://developer.mozilla.org/fr/docs/Web/HTML",
    officialDocLabel: "Documentation MDN — HTML5",
    objectives: [
      "Remplacer les <div> génériques par des balises sémantiques expressives.",
      "Améliorer l'accessibilité pour les lecteurs d'écran (alt, aria-label, hiérarchie Hn).",
      "Optimiser le référencement naturel (SEO) grâce à une structure claire.",
    ],
    sections: [
      {
        heading: "1. Pourquoi utiliser les balises sémantiques HTML5 ?",
        content:
          "Les balises comme <header>, <nav>, <main>, <article>, <aside> et <footer> donnent un sens logique au document. Elles aident les navigateurs, les moteurs de recherche et les technologies d'assistance à comprendre l'organisation de la page.",
        code: `<header>
  <nav aria-label="Menu principal">...</nav>
</header>
<main>
  <article>
    <h1>Titre principal du cours</h1>
    <p>Contenu structuré et accessible.</p>
  </article>
</main>`,
      },
      {
        heading: "2. Accessibilité essentielle sur les images et liens",
        content:
          "Chaque image informative doit posséder un attribut alt descriptif. Les boutons d'icônes seuls doivent inclure un attribut aria-label pour être compris par un lecteur d'écran.",
      },
    ],
    keyTakeaways: [
      "Un seul élément <main> et un seul <h1> principal par page.",
      "Toujours associer un <label htmlFor='...'> à chaque champ de formulaire.",
    ],
  },
  {
    id: "html-formulaires-validation",
    title: "Formulaires HTML5 & Validation Native",
    shortDescription:
      "Concevoir des formulaires fiables avec types d'entrée HTML5, attributs required, pattern, accessibilité et retour utilisateur.",
    category: "HTML",
    level: "Intermediate",
    durationMinutes: 35,
    durationLabel: "35 min",
    author: "Atelier Web — SkillUp",
    image: htmlCssImg,
    officialDocUrl: "https://developer.mozilla.org/fr/docs/Learn/Forms",
    officialDocLabel: "Guide MDN — Formulaires Web",
    objectives: [
      "Utiliser les types sémantiques (email, number, date, time, url).",
      "Appliquer required, min, max, minLength et pattern avant l'envoi.",
      "Différencier button type='submit' et type='button' dans un formulaire.",
    ],
    sections: [
      {
        heading: "1. Attributs natifs de validation",
        content:
          "HTML5 propose des contrôles intégrés qui préviennent les saisies invalides côté navigateur, en complément d'une validation JavaScript/React et serveur.",
        code: `<form>
  <label for="email">Adresse e-mail *</label>
  <input id="email" type="email" required placeholder="etudiant@iit.ens.tn" />
  <button type="submit">Envoyer</button>
</form>`,
      },
      {
        heading: "2. Éviter les soumissions accidentelles",
        content:
          "À l'intérieur d'un <form>, un <button> sans attribut type agit par défaut comme submit. Pensez à préciser type='button' pour les boutons Annuler ou Modifier.",
      },
    ],
    keyTakeaways: [
      "Toujours valider côté client pour l'UX et côté serveur pour la sécurité.",
      "Préciser explicitement type='button' sur les boutons d'action secondaires.",
    ],
  },
  {
    id: "css-flexbox-grid",
    title: "Maîtriser Flexbox & CSS Grid pour le Responsive",
    shortDescription:
      "Concevoir des mises en page modernes et adaptatives sur ordinateur, tablette et mobile sans framework lourd.",
    category: "CSS",
    level: "Beginner",
    durationMinutes: 40,
    durationLabel: "40 min",
    author: "Atelier Design Web",
    image: htmlCssImg,
    officialDocUrl: "https://developer.mozilla.org/fr/docs/Web/CSS/CSS_grid_layout",
    officialDocLabel: "Guide MDN — CSS Grid & Flexbox",
    objectives: [
      "Distinguer les cas d'usage de Flexbox (1 dimension) et Grid (2 dimensions).",
      "Créer des grilles de cartes auto-adaptatives avec repeat(auto-fill, minmax(...)).",
      "Structurer des media queries propres pour mobile et tablette.",
    ],
    sections: [
      {
        heading: "1. Flexbox pour aligner barres et boutons",
        content:
          "Flexbox excelle pour les barres de navigation, les en-têtes, les alignements horizontaux/verticaux et les groupes de badges avec gap.",
        code: `.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}`,
      },
      {
        heading: "2. CSS Grid pour les catalogues de cartes",
        content:
          "CSS Grid permet de construire des grilles fluides qui adaptent automatiquement le nombre de colonnes à la largeur de l'écran.",
        code: `.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}`,
      },
    ],
    keyTakeaways: [
      "Flexbox = alignement sur un axe ; Grid = mise en page lignes + colonnes.",
      "La propriété gap évite les marges négatives complexes.",
    ],
  },
  {
    id: "css-design-system",
    title: "Systèmes de Design, Variables CSS & Mode Sombre",
    shortDescription:
      "Structurer une palette cohérente, des tokens typographiques, des ombres subtiles, un thème sombre et des transitions fluides.",
    category: "CSS",
    level: "Intermediate",
    durationMinutes: 35,
    durationLabel: "35 min",
    author: "Atelier Design Web",
    image: htmlCssImg,
    officialDocUrl: "https://developer.mozilla.org/fr/docs/Web/CSS/Using_CSS_custom_properties",
    officialDocLabel: "MDN — Propriétés personnalisées CSS",
    objectives: [
      "Centraliser les couleurs et rayons dans :root.",
      "Basculer proprement entre thème clair et mode sombre via data-theme.",
      "Créer des transitions douces au survol et au focus clavier.",
    ],
    sections: [
      {
        heading: "1. Centraliser l'identité visuelle avec :root",
        content:
          "Déclarer les couleurs principales, surfaces et ombres dans :root facilite la maintenance et permet de supporter un mode sombre sans dupliquer les règles CSS.",
        code: `:root {
  --navy-dark: #101B3A;
  --violet: #7566E8;
  --lavender: #EEEAFE;
  --bg-light: #F5F6FA;
}

[data-theme="dark"] {
  --bg-light: #0B1226;
}`,
      },
      {
        heading: "2. Micro-interactions et accessibilité",
        content:
          "Utilisez transition sur transform et box-shadow pour un retour visuel discret au survol des cartes, et conservez un contraste élevé en mode clair comme en mode sombre.",
      },
    ],
    keyTakeaways: [
      "Toujours soigner :focus-visible pour la navigation au clavier.",
      "Limiter la palette à 2 couleurs dominantes + 1 couleur d'accent.",
    ],
  },
  {
    id: "js-es6-immutability",
    title: "JavaScript ES6+ : Spread, Destructuration & Immutabilité",
    shortDescription:
      "Maîtriser les bases indispensables à React : fonctions fléchées, map/filter, destructuration et copie immuable.",
    category: "JavaScript",
    level: "Beginner",
    durationMinutes: 30,
    durationLabel: "30 min",
    author: "Module Framework Web — IIT Sfax",
    image: jsImg,
    officialDocUrl: "https://developer.mozilla.org/fr/docs/Web/JavaScript",
    officialDocLabel: "Documentation MDN JavaScript",
    objectives: [
      "Manipuler des tableaux sans mutation avec ..., .map() et .filter().",
      "Utiliser la destructuration d'objets et les propriétés calculées [name].",
      "Écrire un code JavaScript concis et lisible.",
    ],
    sections: [
      {
        heading: "1. Pourquoi l'immutabilité est cruciale en React",
        content:
          "React compare les références mémoire pour détecter les changements d'état. Modifier un tableau avec .push() conserve la même référence et peut empêcher le re-rendu.",
        code: `// Ajout immuable
const nouveauTableau = [...taches, nouvelleTache];

// Suppression immuable
const apresSuppression = taches.filter((t) => t.id !== idASupprimer);

// Modification ciblée immuable
const apresModif = taches.map((t) =>
  t.id === id ? { ...t, estTerminee: !t.estTerminee } : t
);`,
      },
    ],
    keyTakeaways: [
      "Éviter .push() et .splice() sur les états React.",
      "Préférer [...arr], .map() et .filter() qui retournent de nouveaux tableaux.",
    ],
  },
  {
    id: "js-async-fetch-axios",
    title: "Asynchronisme, Promises, Fetch & Axios",
    shortDescription:
      "Comprendre les Promises, async/await, la gestion d'erreurs try/catch et la différence entre Fetch et Axios.",
    category: "JavaScript",
    level: "Intermediate",
    durationMinutes: 45,
    durationLabel: "45 min",
    author: "Chapitre 6 — IIT Sfax",
    image: jsImg,
    officialDocUrl: "https://axios-http.com/docs/intro",
    officialDocLabel: "Documentation officielle Axios",
    objectives: [
      "Comprendre les états d'une Promise : pending, fulfilled, rejected.",
      "Vérifier response.ok avec Fetch et exploiter response.data avec Axios.",
      "Gérer proprement les erreurs réseau et HTTP dans try/catch.",
    ],
    sections: [
      {
        heading: "1. Fetch API vs Axios",
        content:
          "fetch() est natif mais ne rejette pas la Promise sur une erreur 404 ou 500 : il faut vérifier if (!response.ok). Axios convertit automatiquement le JSON dans response.data et déclenche une erreur dès que le statut est hors 2xx.",
        code: `async function chargerDonnees() {
  try {
    const response = await axios.get("/api/ressources");
    return response.data;
  } catch (error) {
    console.error("Erreur API :", error.message);
    throw error;
  }
}`,
      },
    ],
    keyTakeaways: [
      "Toujours encadrer les appels async/await par try/catch/finally.",
      "Afficher un indicateur de chargement tant que la Promise est pending.",
    ],
  },
  {
    id: "react-state-hooks",
    title: "React Hooks : useState, useEffect & Règles Fondamentales",
    shortDescription:
      "Maîtriser la mémoire locale des composants, le cycle de vie, les tableaux de dépendances et le nettoyage d'effets.",
    category: "React",
    level: "Beginner",
    durationMinutes: 45,
    durationLabel: "45 min",
    author: "Chapitre 4 — Module React",
    image: reactImg,
    officialDocUrl: "https://react.dev/reference/react",
    officialDocLabel: "Référence officielle des Hooks React",
    objectives: [
      "Respecter la règle n°1 : appeler les Hooks uniquement au niveau supérieur.",
      "Utiliser la forme fonctionnelle setCount((prev) => prev + 1).",
      "Nettoyer les timers et abonnements dans le return de useEffect.",
    ],
    sections: [
      {
        heading: "1. Les règles d'or de useState",
        content:
          "Ne jamais appeler useState dans un if ou une boucle. Ne jamais réassigner directement une variable d'état ou une prop. Lors d'un événement, passer la référence de fonction onClick={handleClick} sans parenthèses.",
        code: `function Chronometre() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [running]);
}`,
      },
      {
        heading: "2. Les 3 cas du tableau de dépendances de useEffect",
        content:
          "Sans tableau : à chaque rendu. Tableau vide [] : une seule fois au montage. Avec dépendances [id] : au montage et à chaque changement de id.",
      },
    ],
    keyTakeaways: [
      "Toute liste rendue via .map() exige une prop key unique et stable.",
      "Toujours retourner une fonction cleanup pour clearInterval / removeEventListener.",
    ],
  },
  {
    id: "react-router-spa",
    title: "Routage SPA avec React Router v6 & Routes Imbriquées",
    shortDescription:
      "Construire une application multipage sans rechargement grâce à BrowserRouter, NavLink, Outlet, useParams et useNavigate.",
    category: "React",
    level: "Intermediate",
    durationMinutes: 50,
    durationLabel: "50 min",
    author: "Chapitre 7 — IIT Sfax",
    image: reactImg,
    officialDocUrl: "https://reactrouter.com/en/main",
    officialDocLabel: "Documentation officielle React Router",
    objectives: [
      "Organiser des pages autour d'un Layout commun avec <Outlet />.",
      "Mettre en valeur la route active avec <NavLink>.",
      "Extraire des paramètres dynamiques (:id) via useParams() et gérer la route 404 (*).",
    ],
    sections: [
      {
        heading: "1. Architecture Layout + Routes Enfants",
        content:
          "Dans App.jsx, une route parente avec element={<MainLayout />} englobe les routes enfants. MainLayout affiche la barre de navigation persistante et réserve <Outlet /> pour le contenu de la page courante.",
        code: `<Routes>
  <Route path="/" element={<MainLayout />}>
    <Route index element={<Dashboard />} />
    <Route path="ressources" element={<Ressources />} />
    <Route path="ressources/:id" element={<ResourceDetail />} />
    <Route path="*" element={<NotFound />} />
  </Route>
</Routes>`,
      },
    ],
    keyTakeaways: [
      "Utiliser Link/NavLink au lieu de <a> pour éviter le rechargement complet.",
      "Toujours prévoir une route path='*' pour les URL inconnues.",
    ],
  },
  {
    id: "python-fondamentaux",
    title: "Python Moderne : Structures de Données & Fonctions",
    shortDescription:
      "Découvrir les listes, dictionnaires, compréhensions de listes, fonctions et bonnes pratiques de script en Python 3.",
    category: "Python",
    level: "Beginner",
    durationMinutes: 40,
    durationLabel: "40 min",
    author: "Parcours Algorithmique SkillUp",
    image: pythonImg,
    officialDocUrl: "https://docs.python.org/fr/3/",
    officialDocLabel: "Documentation officielle Python 3",
    objectives: [
      "Manipuler efficacement listes, tuples, ensembles (set) et dictionnaires.",
      "Écrire des compréhensions de listes claires et pythoniques.",
      "Structurer des fonctions réutilisables avec valeurs par défaut.",
    ],
    sections: [
      {
        heading: "1. Listes, dictionnaires et compréhensions",
        content:
          "Python permet de transformer et filtrer des collections en une ligne très lisible grâce aux compréhensions de listes, proches de .map() et .filter() en JavaScript.",
        code: `etudiants = [
    {"nom": "Amira", "moyenne": 16.5},
    {"nom": "Youssef", "moyenne": 9.5},
    {"nom": "Sarra", "moyenne": 14.0},
]

admis = [e["nom"] for e in etudiants if e["moyenne"] >= 10]
print("Admis :", admis)  # ['Amira', 'Sarra']`,
      },
    ],
    keyTakeaways: [
      "Privilégier les dictionnaires pour accéder rapidement aux données par clé.",
      "Utiliser des noms explicites et respecter l'indentation PEP 8.",
    ],
  },
  {
    id: "python-fastapi-data",
    title: "Python pour l'Automatisation & Traitement de Fichiers",
    shortDescription:
      "Lire et écrire du JSON/CSV proprement avec pathlib, context managers (with) et gestion des exceptions.",
    category: "Python",
    level: "Intermediate",
    durationMinutes: 55,
    durationLabel: "55 min",
    author: "Parcours Backend & Data SkillUp",
    image: pythonImg,
    officialDocUrl: "https://docs.python.org/fr/3/library/json.html",
    officialDocLabel: "Documentation Python — Module json & pathlib",
    objectives: [
      "Utiliser les blocs with open(...) pour fermer automatiquement les fichiers.",
      "Sérialiser et charger des données structurées au format JSON.",
      "Capturer proprement FileNotFoundError et ValueError.",
    ],
    sections: [
      {
        heading: "1. Lecture/écriture JSON sécurisée",
        content:
          "Le gestionnaire de contexte with garantit la libération du fichier même si une exception survient pendant le traitement.",
        code: `import json
from pathlib import Path

chemin = Path("progression.json")
donnees = {"etudiant": "Rayhan", "xp": 140}
chemin.write_text(json.dumps(donnees, indent=2), encoding="utf-8")`,
      },
    ],
    keyTakeaways: [
      "Toujours spécifier encoding='utf-8' lors de la manipulation de fichiers texte.",
      "Préférer pathlib.Path aux concaténations de chaînes pour les chemins.",
    ],
  },
  {
    id: "java-oop-fondamentaux",
    title: "Programmation Orientée Objet en Java : Classes & Héritage",
    shortDescription:
      "Maîtriser l'encapsulation, les constructeurs, le polymorphisme, les interfaces et les collections Java.",
    category: "Java",
    level: "Beginner",
    durationMinutes: 60,
    durationLabel: "60 min",
    author: "Module Génie Logiciel",
    image: javaImg,
    officialDocUrl: "https://dev.java/learn/",
    officialDocLabel: "Portail officiel Learn Java",
    objectives: [
      "Appliquer l'encapsulation avec attributs privés et getters/setters.",
      "Concevoir des hiérarchies de classes propres avec extends et @Override.",
      "Découpler les comportements grâce aux interfaces.",
    ],
    sections: [
      {
        heading: "1. Encapsulation et Contrat d'Interface",
        content:
          "L'encapsulation protège l'état interne d'un objet. Les interfaces définissent un contrat que plusieurs classes peuvent implémenter différemment.",
        code: `public interface Evaluable {
    double calculerScore();
}

public class Etudiant implements Evaluable {
    private String nom;
    private double moyenne;

    public Etudiant(String nom, double moyenne) {
        this.nom = nom;
        this.moyenne = moyenne;
    }

    @Override
    public double calculerScore() {
        return moyenne * 5;
    }
}`,
      },
    ],
    keyTakeaways: [
      "Garder les attributs private et valider les mutations dans les setters.",
      "Utiliser @Override systématiquement pour éviter les erreurs de signature.",
    ],
  },
  {
    id: "java-streams-collections",
    title: "Java Moderne : Collections, Streams & Spring Boot Intro",
    shortDescription:
      "Filtrer et transformer des listes en Java avec l'API Stream, Optional et comprendre l'architecture d'un contrôleur REST.",
    category: "Java",
    level: "Advanced",
    durationMinutes: 75,
    durationLabel: "75 min",
    author: "Module Architecture Entreprise",
    image: javaImg,
    officialDocUrl:
      "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/package-summary.html",
    officialDocLabel: "Javadoc — java.util.stream",
    objectives: [
      "Enchaîner filter, map et collect avec l'API Stream.",
      "Éviter NullPointerException grâce à Optional<T>.",
      "Comprendre le rôle des annotations @RestController et @GetMapping.",
    ],
    sections: [
      {
        heading: "1. Pipeline déclaratif avec Java Streams",
        content:
          "Comme .filter() et .map() en JavaScript, les Streams Java permettent de décrire les transformations sur une collection de manière déclarative.",
        code: `List<String> admis = etudiants.stream()
    .filter(e -> e.getMoyenne() >= 10.0)
    .map(Etudiant::getNom)
    .sorted()
    .toList();`,
      },
    ],
    keyTakeaways: [
      "Un Stream ne modifie jamais la collection source.",
      "Optional<T> rend explicite l'absence potentielle d'une valeur.",
    ],
  },
  {
    id: "ai-prompt-engineering",
    title: "Prompt Engineering & Intégration d'API IA (LLM)",
    shortDescription:
      "Apprendre à concevoir des prompts efficaces, structurer le contexte système et intégrer Gemini ou Llama via un backend sécurisé.",
    category: "Intelligence artificielle",
    level: "Beginner",
    durationMinutes: 35,
    durationLabel: "35 min",
    author: "Labo IA Pédagogique SkillUp",
    image: aiImg,
    officialDocUrl: "https://ai.google.dev/gemini-api/docs",
    officialDocLabel: "Documentation officielle Google Gemini API",
    objectives: [
      "Formuler des instructions système (System Prompt) précises et adaptatives.",
      "Adapter le ton d'un assistant (ex : mode débutant vs expert).",
      "Sécuriser les appels LLM derrière un serveur Express intermédiaire.",
    ],
    sections: [
      {
        heading: "1. Anatomie d'un bon prompt pédagogique",
        content:
          "Un prompt structuré définit : 1) le rôle de l'assistant, 2) le public cible (ex : étudiant débutant), 3) le format attendu (étapes + exemple), et 4) la contrainte de clarté.",
        code: `const systemPrompt = \`
Tu es un tuteur informatique bienveillant.
Adapte ton explication au niveau débutant avec une analogie simple,
un court exemple de code et 3 points clés à retenir.
\`;`,
      },
    ],
    keyTakeaways: [
      "Toujours fournir du contexte et un format de sortie clair au modèle.",
      "Prévoir un fallback et un message d'erreur si le quota ou le réseau échoue.",
    ],
  },
  {
    id: "ai-ml-supervised",
    title: "Fondamentaux du Machine Learning Supervisé",
    shortDescription:
      "Comprendre la séparation train/test, la régression, la classification, le surapprentissage (overfitting) et les métriques.",
    category: "Intelligence artificielle",
    level: "Intermediate",
    durationMinutes: 65,
    durationLabel: "65 min",
    author: "Parcours IA & ML",
    image: aiImg,
    officialDocUrl: "https://scikit-learn.org/stable/supervised_learning.html",
    officialDocLabel: "Documentation Scikit-Learn — Supervised Learning",
    objectives: [
      "Différencier régression (valeur continue) et classification (classe discrète).",
      "Éviter la fuite de données (data leakage) lors du split train/test.",
      "Interpréter Accuracy, Precision, Recall et F1-score.",
    ],
    sections: [
      {
        heading: "1. Cycle d'entraînement d'un modèle supervisé",
        content:
          "On divise les données en jeu d'entraînement et jeu de test, on entraîne le modèle sur X_train/y_train, puis on évalue sa capacité à généraliser sur X_test.",
        code: `from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model = RandomForestClassifier(random_state=42)
model.fit(X_train, y_train)
print("Score test :", model.score(X_test, y_test))`,
      },
    ],
    keyTakeaways: [
      "Un score de 100% sur le train avec 60% sur le test signale un overfitting.",
      "Toujours choisir la métrique adaptée au déséquilibre des classes.",
    ],
  },
  {
    id: "cyber-owasp-web",
    title: "Sécurité Web : Top OWASP, XSS & Injection SQL",
    shortDescription:
      "Identifier les vulnérabilités web les plus fréquentes et appliquer les défenses essentielles dans React et Node.js.",
    category: "Cybersécurité",
    level: "Intermediate",
    durationMinutes: 50,
    durationLabel: "50 min",
    author: "Module Cybersécurité",
    image: cyberImg,
    officialDocUrl: "https://owasp.org/www-project-top-ten/",
    officialDocLabel: "OWASP Top 10 officiel",
    objectives: [
      "Comprendre le fonctionnement d'une attaque XSS et d'une injection SQL.",
      "Savoir pourquoi React échappe le JSX par défaut et quand rester vigilant.",
      "Protéger les clés API, CORS et validations côté serveur.",
    ],
    sections: [
      {
        heading: "1. Prévenir XSS et Injections",
        content:
          "React échappe automatiquement le contenu inséré entre accolades {valeur}. Le danger apparaît avec dangerouslySetInnerHTML ou les liens javascript:. Côté base de données, utilisez toujours des requêtes préparées paramétrées.",
        code: `// Requête paramétrée sécurisée (jamais de concaténation SQL)
const sql = "SELECT id, nom FROM etudiants WHERE email = ?";
db.execute(sql, [emailUtilisateur]);`,
      },
    ],
    keyTakeaways: [
      "La validation côté frontend améliore l'UX, mais la sécurité réelle se fait côté serveur.",
      "Ne jamais commiter de fichier .env contenant de vraies clés secrètes.",
    ],
  },
  {
    id: "cyber-auth-jwt-https",
    title: "Authentification Moderne, Hachage & Bonnes Pratiques",
    shortDescription:
      "Découvrir le principe du hachage salé des mots de passe, les tokens JWT, HTTPS et le contrôle d'accès par routes.",
    category: "Cybersécurité",
    level: "Advanced",
    durationMinutes: 60,
    durationLabel: "60 min",
    author: "Module Cybersécurité",
    image: cyberImg,
    officialDocUrl: "https://cheatsheetseries.owasp.org/",
    officialDocLabel: "OWASP Cheat Sheet Series",
    objectives: [
      "Distinguer chiffrement réversible et hachage irréversible (bcrypt/argon2).",
      "Comprendre la structure d'un JWT (Header.Payload.Signature).",
      "Concevoir un composant ProtectedRoute côté React.",
    ],
    sections: [
      {
        heading: "1. Routes protégées et contrôle côté serveur",
        content:
          "Un composant ProtectedRoute redirige l'utilisateur non authentifié vers /connexion, mais le serveur doit toujours vérifier la signature du token à chaque requête sensible.",
      },
    ],
    keyTakeaways: [
      "Ne jamais stocker de mot de passe en clair, même en base de test.",
      "Un token JWT signé garantit l'intégrité, pas la confidentialité des champs.",
    ],
  },
  {
    id: "ds-pandas-cleaning",
    title: "Analyse & Nettoyage de Données avec Pandas",
    shortDescription:
      "Charger des jeux de données CSV, traiter les valeurs manquantes, grouper des métriques et détecter les anomalies.",
    category: "Data Science",
    level: "Beginner",
    durationMinutes: 45,
    durationLabel: "45 min",
    author: "Parcours Data Science SkillUp",
    image: dsImg,
    officialDocUrl: "https://pandas.pydata.org/docs/",
    officialDocLabel: "Documentation officielle Pandas",
    objectives: [
      "Explorer un DataFrame avec .head(), .info() et .describe().",
      "Gérer les valeurs manquantes (isna, fillna, dropna) et les doublons.",
      "Calculer des agrégations pertinentes avec .groupby().",
    ],
    sections: [
      {
        heading: "1. Pipeline d'exploration et nettoyage",
        content:
          "Avant toute visualisation ou modélisation, 70% du travail consiste à diagnostiquer la qualité des données : types de colonnes, valeurs nulles et doublons.",
        code: `import pandas as pd

df = pd.read_csv("etudiants.csv")
df["moyenne"] = df["moyenne"].fillna(df["moyenne"].median())
resume = df.groupby("filiere")["moyenne"].mean()
print(resume)`,
      },
    ],
    keyTakeaways: [
      "Toujours inspecter la distribution avant d'imputer par la moyenne ou la médiane.",
      "Vérifier l'absence de doublons avec df.duplicated().sum().",
    ],
  },
  {
    id: "ds-dataviz-kpi",
    title: "Visualisation de Données & Conception de Tableaux de Bord",
    shortDescription:
      "Choisir le bon graphique (barres, aires, lignes), calculer des KPI fiables et présenter des tendances hebdomadaires.",
    category: "Data Science",
    level: "Intermediate",
    durationMinutes: 40,
    durationLabel: "40 min",
    author: "Parcours Data Science SkillUp",
    image: dsImg,
    officialDocUrl: "https://recharts.org/en-US/api",
    officialDocLabel: "Documentation officielle Recharts",
    objectives: [
      "Associer chaque type de donnée au graphique adapté.",
      "Calculer des indicateurs dynamiques à partir des événements utilisateur.",
      "Éviter la surcharge visuelle sur un Dashboard EdTech.",
    ],
    sections: [
      {
        heading: "1. Du journal d'événements aux KPI",
        content:
          "Un bon tableau de bord calcule ses indicateurs (temps d'étude, taux d'achèvement, évolution hebdomadaire) directement depuis les données enregistrées, sans valeurs figées.",
      },
    ],
    keyTakeaways: [
      "Un graphique en aires ou barres montre clairement l'effort quotidien sur 7 jours.",
      "Des KPI fiables doivent évoluer dès qu'une action utilisateur est réalisée.",
    ],
  },
  {
    id: "web-architecture-http",
    title: "Architecture Web, HTTP & APIs REST",
    shortDescription:
      "Comprendre le modèle client-serveur, les méthodes HTTP (GET, POST, PUT, DELETE), les codes de statut et le format JSON.",
    category: "Développement Web",
    level: "Beginner",
    durationMinutes: 35,
    durationLabel: "35 min",
    author: "Parcours Full-Stack SkillUp",
    image: webImg,
    officialDocUrl: "https://developer.mozilla.org/fr/docs/Web/HTTP",
    officialDocLabel: "Documentation MDN — Protocole HTTP",
    objectives: [
      "Comprendre les échanges requête / réponse entre navigateur et serveur.",
      "Maîtriser les méthodes CRUD d'une API REST et les codes 2xx, 4xx, 5xx.",
      "Structurer des échanges de données propres au format JSON.",
    ],
    sections: [
      {
        heading: "1. Le modèle Client–Serveur et les requêtes HTTP",
        content:
          "Dans une application web moderne, le frontend (React) communique avec un serveur backend (Node.js/Express) via des requêtes HTTP. Chaque requête comporte une méthode, une URL, des en-têtes (headers) et éventuellement un corps JSON.",
      },
      {
        heading: "2. Les méthodes REST essentielles",
        content:
          "GET récupère des ressources sans les modifier, POST en crée de nouvelles, PUT remplace une ressource complète, PATCH la modifie partiellement et DELETE la supprime.",
        code: `GET    /api/etudiants       -> Liste des étudiants (200 OK)
POST   /api/etudiants       -> Créer un étudiant (201 Created)
PUT    /api/etudiants/12    -> Remplacer l'étudiant 12
DELETE /api/etudiants/12    -> Supprimer l'étudiant 12`,
      },
      {
        heading: "3. Codes de statut à connaître",
        content:
          "200 OK et 201 Created indiquent un succès. 400 Bad Request signale une erreur de saisie client, 401/403 un problème d'accès, 404 une ressource introuvable et 500 une erreur interne côté serveur.",
      },
    ],
    keyTakeaways: [
      "Séparer clairement la présentation frontend et la logique métier backend.",
      "Toujours valider les codes de statut HTTP avant de traiter la réponse.",
      "Ne jamais placer de secret ou de clé API dans le code client.",
    ],
  },
  {
    id: "web-fullstack-vite-express",
    title: "Connecter React (Vite) à un Backend Express",
    shortDescription:
      "Mettre en place une architecture découplée avec proxy Vite, CORS, variables d'environnement et gestion des erreurs.",
    category: "Développement Web",
    level: "Intermediate",
    durationMinutes: 50,
    durationLabel: "50 min",
    author: "Parcours Full-Stack SkillUp",
    image: webImg,
    officialDocUrl: "https://expressjs.com/",
    officialDocLabel: "Documentation officielle Express.js",
    objectives: [
      "Configurer CORS et les variables d'environnement côté serveur.",
      "Envoyer des requêtes POST sécurisées depuis React avec Axios.",
      "Gérer les états UX : chargement, succès et erreur réseau.",
    ],
    sections: [
      {
        heading: "1. Pourquoi passer par un backend Express ?",
        content:
          "Le navigateur expose tout le code JavaScript livré à l'utilisateur. Pour appeler un service tiers nécessitant une clé secrète (comme une API IA), le frontend appelle votre serveur Express qui injecte la clé depuis .env.",
        code: `// Exemple de route Express sécurisée
app.post("/api/assistant", async (req, res) => {
  const { message } = req.body;
  if (!message?.trim()) {
    return res.status(400).json({ error: "Message requis" });
  }
  // Appel API externe avec process.env.API_KEY
});`,
      },
      {
        heading: "2. Proxy Vite en développement",
        content:
          "Dans vite.config.js, l'option server.proxy redirige les appels /api vers http://localhost:5000, ce qui simplifie les tests locaux tout en gardant une configuration propre.",
      },
    ],
    keyTakeaways: [
      "Utiliser .env côté serveur et .env.example pour documenter la configuration.",
      "Prévoir des timeouts et des messages d'erreur compréhensibles pour l'utilisateur.",
    ],
  },
];
