export const quizzesData = {
  HTML: {
    id: "HTML",
    title: "Quiz HTML5 & Sémantique",
    description:
      "Testez vos connaissances sur les balises sémantiques, formulaires et accessibilité web.",
    difficulty: "Beginner",
    questions: [
      {
        id: "html-1",
        question: "Quelle balise HTML5 représente le contenu principal unique d'une page ?",
        options: ["<section>", "<main>", "<article>", "<div class='main'>"],
        correctIndex: 1,
        explanation:
          "La balise <main> identifie le contenu dominant unique du corps du document, facilitant l'accessibilité.",
      },
      {
        id: "html-2",
        question:
          "Quel attribut relie explicitement un <label> à un champ <input id='email'> ?",
        options: ["name", "target", "for", "aria-link"],
        correctIndex: 2,
        explanation:
          "En HTML pur, l'attribut for='email' associe le label au champ possédant id='email' (en JSX on écrit htmlFor).",
      },
      {
        id: "html-3",
        question:
          "Quel attribut HTML natif empêche la soumission si un champ texte est laissé vide ?",
        options: ["validate", "mandatory", "required", "not-null"],
        correctIndex: 2,
        explanation:
          "L'attribut booléen required active le contrôle natif du navigateur avant l'envoi du formulaire.",
      },
      {
        id: "html-4",
        question: "Pourquoi l'attribut alt sur une balise <img> est-il indispensable ?",
        options: [
          "Pour accélérer le CSS",
          "Pour l'accessibilité (lecteurs d'écran) et le texte alternatif si l'image ne charge pas",
          "Pour définir la largeur de l'image",
          "Pour transformer l'image en lien",
        ],
        correctIndex: 1,
        explanation:
          "L'attribut alt décrit l'image pour les technologies d'assistance et s'affiche en cas d'échec de chargement.",
      },
      {
        id: "html-5",
        question:
          "Quel type de bouton ne soumet PAS un formulaire lorsqu'on clique dessus à l'intérieur d'un <form> ?",
        options: ["type='submit'", "type='send'", "type='button'", "Sans attribut type"],
        correctIndex: 2,
        explanation:
          "Par défaut, un <button> sans type dans un formulaire agit comme submit. Il faut préciser type='button' pour un bouton d'action ou de réinitialisation.",
      },
    ],
  },
  CSS: {
    id: "CSS",
    title: "Quiz CSS Moderne, Flexbox & Grid",
    description:
      "Vérifiez votre maîtrise de la mise en page responsive, des sélecteurs et des variables CSS.",
    difficulty: "Beginner",
    questions: [
      {
        id: "css-1",
        question:
          "En Flexbox, quelle propriété aligne les éléments horizontalement selon l'axe principal par défaut ?",
        options: ["align-items", "justify-content", "flex-wrap", "place-self"],
        correctIndex: 1,
        explanation:
          "Avec flex-direction: row (par défaut), justify-content contrôle l'alignement sur l'axe horizontal.",
      },
      {
        id: "css-2",
        question: "Comment déclare-t-on une variable CSS globale accessible dans toute la feuille de style ?",
        options: [
          "Dans body { $color: #7566E8; }",
          "Dans :root { --violet: #7566E8; }",
          "Avec @var violet = #7566E8;",
          "Dans * { var(violet): #7566E8; }",
        ],
        correctIndex: 1,
        explanation:
          "Les propriétés personnalisées CSS commencent par -- et sont généralement définies dans le sélecteur :root.",
      },
      {
        id: "css-3",
        question:
          "Que fait box-sizing: border-box sur un élément ?",
        options: [
          "Il supprime toutes les bordures",
          "Il inclut padding et border dans la largeur/hauteur déclarées",
          "Il centre automatiquement la boîte",
          "Il transforme l'élément en grille",
        ],
        correctIndex: 1,
        explanation:
          "border-box évite que padding et border n'augmentent la largeur totale de l'élément, simplifiant le responsive.",
      },
      {
        id: "css-4",
        question:
          "Quelle valeur CSS Grid crée autant de colonnes que possible d'au moins 260px ?",
        options: [
          "grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));",
          "grid-columns: flex(260px);",
          "display: flex-grid(260px);",
          "grid-auto-flow: 260px;",
        ],
        correctIndex: 0,
        explanation:
          "La combinaison repeat(auto-fill, minmax(260px, 1fr)) est le motif standard pour des grilles de cartes responsive.",
      },
      {
        id: "css-5",
        question: "Comment écrit-on l'attribut HTML class en JSX React ?",
        options: ["class", "cssClass", "className", "styleClass"],
        correctIndex: 2,
        explanation:
          "class étant un mot-clé réservé en JavaScript, JSX utilise la convention camelCase className.",
      },
    ],
  },
  JavaScript: {
    id: "JavaScript",
    title: "Quiz JavaScript ES6+ & Asynchronisme",
    description:
      "Évaluez vos réflexes sur ES6+, l'immutabilité, les Promises, Fetch et Axios.",
    difficulty: "Intermediate",
    questions: [
      {
        id: "js-1",
        question:
          "Quelle méthode retourne un NOUVEAU tableau contenant uniquement les éléments qui valident une condition ?",
        options: [".forEach()", ".push()", ".filter()", ".splice()"],
        correctIndex: 2,
        explanation:
          ".filter() crée un nouveau tableau sans modifier l'original, ce qui respecte l'immutabilité en React.",
      },
      {
        id: "js-2",
        question:
          "Quelle différence importante existe entre fetch() et axios concernant les réponses HTTP 404 ou 500 ?",
        options: [
          "fetch() rejette automatiquement la Promise sur 404",
          "axios déclenche une erreur sur les statuts hors 2xx, tandis que fetch() demande de vérifier response.ok",
          "fetch() convertit déjà le JSON dans response.data",
          "axios ne supporte pas async/await",
        ],
        correctIndex: 1,
        explanation:
          "Avec fetch(), seule une erreur réseau rejette la Promise ; il faut tester if (!response.ok). Axios rejette directement hors 2xx.",
      },
      {
        id: "js-3",
        question:
          "Que fait l'expression { ...formData, [name]: value } ?",
        options: [
          "Elle mute directement formData",
          "Elle crée un nouvel objet copiant formData et mettant à jour dynamiquement la propriété name",
          "Elle supprime toutes les autres clés",
          "Elle convertit l'objet en tableau",
        ],
        correctIndex: 1,
        explanation:
          "Le spread ... copie les propriétés existantes et [name] est une propriété calculée.",
      },
      {
        id: "js-4",
        question: "Quels sont les trois états possibles d'une Promise en JavaScript ?",
        options: [
          "start, stop, reset",
          "loading, success, fail",
          "pending, fulfilled, rejected",
          "open, closed, cached",
        ],
        correctIndex: 2,
        explanation:
          "Une Promise est d'abord pending, puis devient fulfilled (réussie) ou rejected (échouée).",
      },
      {
        id: "js-5",
        question: "Comment sauvegarde-t-on un tableau JavaScript dans localStorage ?",
        options: [
          "localStorage.setItem('cle', tableau)",
          "localStorage.setItem('cle', JSON.stringify(tableau))",
          "localStorage.saveArray('cle', tableau)",
          "JSON.parse(localStorage.setItem('cle', tableau))",
        ],
        correctIndex: 1,
        explanation:
          "localStorage ne stocke que des chaînes de caractères : il faut sérialiser avec JSON.stringify() et relire avec JSON.parse().",
      },
    ],
  },
  React: {
    id: "React",
    title: "Quiz React Hooks & React Router v6",
    description:
      "Questions clés de soutenance sur useState, useEffect, les props, l'immutabilité et le routage SPA.",
    difficulty: "Intermediate",
    questions: [
      {
        id: "react-1",
        question:
          "Pourquoi faut-il éviter d'écrire <button onClick={incrementer()}> dans du JSX ?",
        options: [
          "Parce que JSX interdit les fonctions",
          "Parce que les parenthèses () exécutent la fonction immédiatement pendant le rendu, pouvant provoquer une boucle infinie",
          "Parce qu'il faut utiliser onclick en minuscules",
          "Parce que onClick ne fonctionne pas sur <button>",
        ],
        correctIndex: 1,
        explanation:
          "On doit passer la référence de la fonction onClick={incrementer} (ou () => incrementer(id)) sans l'invoquer lors du rendu.",
      },
      {
        id: "react-2",
        question:
          "Pourquoi est-il interdit d'appeler useState à l'intérieur d'un bloc if ?",
        options: [
          "React exige un ordre d'appel constant des Hooks au niveau supérieur à chaque rendu",
          "useState est asynchrone",
          "Les blocs if ne fonctionnent pas dans les composants",
          "useState ne peut stocker que des nombres",
        ],
        correctIndex: 0,
        explanation:
          "Règle n°1 des Hooks : toujours les appeler au top-level du composant pour préserver l'ordre interne des états.",
      },
      {
        id: "react-3",
        question:
          "Quel composant React Router affiche le composant correspondant à la route enfant dans un Layout parent ?",
        options: ["<BrowserRouter />", "<Navigate />", "<Outlet />", "<RouteView />"],
        correctIndex: 2,
        explanation:
          "<Outlet /> sert d'emplacement dynamique où React Router injecte la route enfant active.",
      },
      {
        id: "react-4",
        question:
          "Quel Hook permet de récupérer le paramètre :id d'une URL comme /ressources/:id ?",
        options: ["useNavigate()", "useParams()", "useLocation()", "useEffect()"],
        correctIndex: 1,
        explanation:
          "const { id } = useParams() extrait les segments dynamiques définis dans la route.",
      },
      {
        id: "react-5",
        question:
          "Que retourne un useEffect(() => { const id = setInterval(...); return () => clearInterval(id); }, []) ?",
        options: [
          "Une nouvelle valeur d'état",
          "Une fonction de nettoyage exécutée au démontage pour éviter les fuites mémoire",
          "Une promesse JSON",
          "Un composant JSX",
        ],
        correctIndex: 1,
        explanation:
          "La fonction retournée (cleanup) nettoie timers et écouteurs avant un nouvel effet ou lors du démontage du composant.",
      },
    ],
  },
  Python: {
    id: "Python",
    title: "Quiz Python & Manipulation de Données",
    description:
      "Testez vos acquis sur la syntaxe Python 3, les collections, les fonctions et la manipulation de fichiers.",
    difficulty: "Beginner",
    questions: [
      {
        id: "py-1",
        question: "Quelle est la sortie de [x * 2 for x in [1, 2, 3]] en Python ?",
        options: ["[1, 2, 3]", "[2, 4, 6]", "(2, 4, 6)", "{2, 4, 6}"],
        correctIndex: 1,
        explanation:
          "Une compréhension de liste entre crochets [...] produit une nouvelle liste transformée : [2, 4, 6].",
      },
      {
        id: "py-2",
        question: "Quelle structure Python garantit l'unicité des éléments (pas de doublons) ?",
        options: ["list", "tuple", "set", "str"],
        correctIndex: 2,
        explanation:
          "Un ensemble (set) stocke des éléments uniques sans doublons.",
      },
      {
        id: "py-3",
        question: "Pourquoi recommande-t-on d'ouvrir un fichier avec l'instruction with open(...) ?",
        options: [
          "Pour chiffrer automatiquement le fichier",
          "Pour garantir la fermeture automatique du fichier même en cas d'erreur",
          "Pour convertir le fichier en PDF",
          "Pour exécuter le fichier comme un script",
        ],
        correctIndex: 1,
        explanation:
          "Le gestionnaire de contexte with ferme proprement la ressource dès la sortie du bloc.",
      },
      {
        id: "py-4",
        question: "Comment accède-t-on à la valeur associée à 'nom' dans un dictionnaire d sans lever d'erreur si la clé n'existe pas ?",
        options: ["d['nom']", "d.get('nom')", "d.fetch('nom')", "d->nom"],
        correctIndex: 1,
        explanation:
          "d.get('nom') retourne None (ou une valeur par défaut) au lieu de lever une KeyError.",
      },
      {
        id: "py-5",
        question: "Quel mot-clé définit une fonction en Python ?",
        options: ["function", "func", "def", "lambda_fn"],
        correctIndex: 2,
        explanation:
          "Les fonctions nommées en Python sont déclarées avec le mot-clé def.",
      },
    ],
  },
  Java: {
    id: "Java",
    title: "Quiz Java POO & Streams",
    description:
      "Validez vos notions sur l'encapsulation, les interfaces, Optional et l'API Stream en Java.",
    difficulty: "Intermediate",
    questions: [
      {
        id: "java-1",
        question: "Quel principe de la POO consiste à garder les attributs private et exposer des getters/setters contrôlés ?",
        options: ["Polymorphisme", "Encapsulation", "Surcharge", "Récursivité"],
        correctIndex: 1,
        explanation:
          "L'encapsulation protège les données internes d'une classe en contrôlant l'accès via des méthodes publiques.",
      },
      {
        id: "java-2",
        question: "À quoi sert l'annotation @Override en Java ?",
        options: [
          "À supprimer une méthode parente",
          "À indiquer et vérifier au compilateur qu'une méthode redéfinit bien celle de sa superclasse ou interface",
          "À rendre la méthode statique",
          "À créer un thread",
        ],
        correctIndex: 1,
        explanation:
          "@Override garantit que la signature correspond exactement à la méthode parente, évitant des bugs silencieux.",
      },
      {
        id: "java-3",
        question: "Quelle classe Java aide à éviter les NullPointerException en modélisant une valeur éventuellement absente ?",
        options: ["Nullable<T>", "Optional<T>", "Void<T>", "SafeRef<T>"],
        correctIndex: 1,
        explanation:
          "Optional<T> rend explicite la possibilité d'absence de valeur et propose .orElse(), .isPresent(), etc.",
      },
      {
        id: "java-4",
        question: "Dans l'API Stream Java, quelle opération intermédiaire sélectionne uniquement les éléments respectant un prédicat ?",
        options: [".filter()", ".collect()", ".forEach()", ".reduce()"],
        correctIndex: 0,
        explanation:
          ".filter(predicate) conserve uniquement les éléments pour lesquels le prédicat retourne true.",
      },
      {
        id: "java-5",
        question: "Un Stream Java modifie-t-il directement la liste source ?",
        options: [
          "Oui, toujours",
          "Non, il produit un nouveau résultat sans muter la collection d'origine",
          "Uniquement sur les ArrayList",
          "Seulement avec .sorted()",
        ],
        correctIndex: 1,
        explanation:
          "Les Streams Java suivent un paradigme fonctionnel et ne modifient pas la source de données.",
      },
    ],
  },
  "Intelligence artificielle": {
    id: "Intelligence artificielle",
    title: "Quiz Intelligence Artificielle & Machine Learning",
    description:
      "Vérifiez vos bases sur le Machine Learning supervisé, l'overfitting, les LLM et le Prompt Engineering.",
    difficulty: "Intermediate",
    questions: [
      {
        id: "ai-1",
        question: "Qu'appelle-t-on 'overfitting' (surapprentissage) en Machine Learning ?",
        options: [
          "Le modèle apprend trop lentement",
          "Le modèle mémorise les données d'entraînement et généralise mal sur le jeu de test",
          "Le jeu de données contient trop peu de colonnes",
          "Le GPU manque de mémoire",
        ],
        correctIndex: 1,
        explanation:
          "Un modèle en overfitting obtient un excellent score sur le train mais chute sur des données inédites (test).",
      },
      {
        id: "ai-2",
        question: "Pourquoi sépare-t-on les données en jeu d'entraînement (train) et jeu de test (test) ?",
        options: [
          "Pour doubler la taille du fichier CSV",
          "Pour évaluer objectivement la capacité de généralisation du modèle sur des données jamais vues",
          "Pour supprimer les valeurs nulles",
          "Pour accélérer l'affichage graphique",
        ],
        correctIndex: 1,
        explanation:
          "Tester sur des données tenues à l'écart pendant l'entraînement permet de mesurer les performances réelles.",
      },
      {
        id: "ai-3",
        question: "Quel type de tâche prédit une catégorie discrète (ex : Spam / Non-Spam) ?",
        options: ["Régression linéaire", "Classification", "Clustering K-Means", "Réduction de dimension"],
        correctIndex: 1,
        explanation:
          "La classification prédit une étiquette de classe discrète, contrairement à la régression qui prédit une valeur numérique continue.",
      },
      {
        id: "ai-4",
        question: "Dans une architecture web avec LLM (Gemini, OpenAI...), où doit être stockée la clé API secrète ?",
        options: [
          "Dans un composant React",
          "Dans localStorage",
          "Uniquement côté serveur backend (.env)",
          "Dans l'URL du navigateur",
        ],
        correctIndex: 2,
        explanation:
          "Le code frontend est lisible par n'importe quel navigateur ; les secrets doivent rester dans le backend (.env).",
      },
      {
        id: "ai-5",
        question: "À quoi sert le 'System Prompt' envoyé à un modèle de langage ?",
        options: [
          "À formater le disque dur",
          "À définir le rôle, les règles pédagogiques et le format de réponse attendu",
          "À compiler le code JavaScript",
          "À remplacer HTTPS",
        ],
        correctIndex: 1,
        explanation:
          "Le System Prompt cadre le comportement, le ton et les contraintes de l'assistant sur toute la conversation.",
      },
    ],
  },
  Cybersécurité: {
    id: "Cybersécurité",
    title: "Quiz Cybersécurité Web & OWASP",
    description:
      "Testez vos réflexes sur les failles XSS, injections SQL, hachage, CORS et tokens JWT.",
    difficulty: "Intermediate",
    questions: [
      {
        id: "cyber-1",
        question: "Quelle technique protège efficacement contre les injections SQL ?",
        options: [
          "Concaténer directement les champs dans la requête SQL",
          "Utiliser des requêtes préparées paramétrées",
          "Masquer le formulaire en CSS",
          "Désactiver HTTPS",
        ],
        correctIndex: 1,
        explanation:
          "Les requêtes paramétrées séparent le code SQL des données utilisateur, empêchant toute altération de la requête.",
      },
      {
        id: "cyber-2",
        question: "Comment React protège-t-il par défaut contre les attaques XSS simples dans le JSX ?",
        options: [
          "En chiffrant le DOM",
          "En échappant automatiquement les valeurs affichées entre accolades {valeur}",
          "En bloquant tous les formulaires",
          "En supprimant les balises <p>",
        ],
        correctIndex: 1,
        explanation:
          "React convertit les caractères spéciaux en texte sûr lors du rendu JSX (sauf usage explicite de dangerouslySetInnerHTML).",
      },
      {
        id: "cyber-3",
        question: "Comment doit-on stocker les mots de passe utilisateurs dans une base de données ?",
        options: [
          "En texte clair",
          "En Base64",
          "Hachés avec un algorithme lent et salé (bcrypt ou argon2)",
          "Dans un commentaire HTML",
        ],
        correctIndex: 2,
        explanation:
          "Le hachage salé irréversible avec bcrypt ou argon2 résiste aux attaques par dictionnaire et tables arc-en-ciel.",
      },
      {
        id: "cyber-4",
        question: "À quoi sert le mécanisme CORS côté serveur Express ?",
        options: [
          "À compresser les images SVG",
          "À autoriser explicitement les origines frontend habilitées à interroger l'API",
          "À minifier le CSS",
          "À créer des routes React",
        ],
        correctIndex: 1,
        explanation:
          "CORS (Cross-Origin Resource Sharing) indique au navigateur quels domaines ont le droit de lire les réponses de l'API.",
      },
      {
        id: "cyber-5",
        question: "Pourquoi ne doit-on jamais valider les permissions uniquement dans le frontend React ?",
        options: [
          "Parce que CSS peut les annuler",
          "Parce qu'un utilisateur peut modifier le client ou appeler directement l'API backend",
          "Parce que React Router ne supporte pas les conditions",
          "Parce que localStorage est synchrone",
        ],
        correctIndex: 1,
        explanation:
          "La validation côté frontend améliore l'expérience utilisateur, mais seule la vérification côté serveur garantit la sécurité.",
      },
    ],
  },
  "Data Science": {
    id: "Data Science",
    title: "Quiz Data Science, Pandas & KPI",
    description:
      "Évaluez vos connaissances sur le nettoyage de données, Pandas, l'agrégation et la visualisation.",
    difficulty: "Beginner",
    questions: [
      {
        id: "ds-1",
        question: "En Pandas, quelle méthode remplace les valeurs manquantes (NaN) d'un DataFrame ?",
        options: [".dropna()", ".fillna()", ".isna()", ".describe()"],
        correctIndex: 1,
        explanation:
          ".fillna(valeur) remplace les valeurs manquantes, tandis que .dropna() supprime les lignes/colonnes concernées.",
      },
      {
        id: "ds-2",
        question: "Quelle méthode Pandas permet de calculer des statistiques groupées par catégorie (ex : moyenne par filière) ?",
        options: [".groupby()", ".sort_values()", ".head()", ".to_csv()"],
        correctIndex: 0,
        explanation:
          "df.groupby('colonne').mean() regroupe les lignes par catégorie avant d'appliquer l'agrégation.",
      },
      {
        id: "ds-3",
        question: "Que retourne df.duplicated().sum() sur un DataFrame Pandas ?",
        options: [
          "La somme de toutes les colonnes numériques",
          "Le nombre total de lignes en double",
          "Le nombre de valeurs manquantes",
          "La moyenne des colonnes",
        ],
        correctIndex: 1,
        explanation:
          ".duplicated() renvoie un booléen par ligne, et .sum() compte le nombre de True (doublons).",
      },
      {
        id: "ds-4",
        question: "Quel indicateur est le plus robuste face aux valeurs aberrantes (outliers) extrêmes ?",
        options: ["La moyenne arithmétique", "La médiane", "La somme totale", "Le maximum"],
        correctIndex: 1,
        explanation:
          "La médiane (50e percentile) est beaucoup moins sensible aux valeurs extrêmes que la moyenne.",
      },
      {
        id: "ds-5",
        question: "Quel type de graphique est idéal pour suivre l'évolution quotidienne du temps d'étude sur 7 jours ?",
        options: [
          "Un nuage de mots",
          "Un graphique en aires ou en lignes (AreaChart / LineChart)",
          "Un diagramme circulaire à 20 tranches",
          "Un tableau brut sans légende",
        ],
        correctIndex: 1,
        explanation:
          "Les graphiques en lignes ou en aires mettent immédiatement en évidence les tendances temporelles.",
      },
    ],
  },
};

export const QUIZ_CATEGORIES = Object.keys(quizzesData);
