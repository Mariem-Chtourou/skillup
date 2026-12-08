import { useState } from "react";
import { Link } from "react-router-dom";
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  Award,
  Sparkles,
  Bot,
} from "lucide-react";
import { quizzesData, QUIZ_CATEGORIES } from "../data/quizzesData";

const OPTION_LETTERS = ["A", "B", "C", "D"];

function getResultFeedback(percentage) {
  if (percentage >= 80) {
    return "Excellent travail ! Tu maîtrises parfaitement cette thématique.";
  }
  if (percentage >= 60) {
    return "Bravo ! Le quiz est validé. Quelques révisions te permettront d'atteindre 100%.";
  }
  return "Continue tes efforts ! Consulte les ressources associées puis retente le quiz.";
}

function Quiz({ quizHistory, passedQuizCategories, onCompleteQuiz }) {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [finishedResult, setFinishedResult] = useState(null);

  const activeQuiz = selectedCategory ? quizzesData[selectedCategory] : null;

  const handleStartQuiz = (categoryKey) => {
    setSelectedCategory(categoryKey);
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setFinishedResult(null);
  };

  const handleNextQuestion = () => {
    if (selectedOption === null || !activeQuiz) return;

    const currentQuestion = activeQuiz.questions[currentIndex];
    const nextAnswers = [
      ...answers,
      {
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        options: currentQuestion.options,
        chosenIndex: selectedOption,
        correctIndex: currentQuestion.correctIndex,
        explanation: currentQuestion.explanation,
        isCorrect: selectedOption === currentQuestion.correctIndex,
      },
    ];

    if (currentIndex + 1 < activeQuiz.questions.length) {
      setAnswers(nextAnswers);
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      return;
    }

    // Fin du quiz : calcul du score final
    const score = nextAnswers.filter((a) => a.isCorrect).length;
    const total = activeQuiz.questions.length;
    const percentage = Math.round((score / total) * 100);
    const passed = percentage >= 60;

    const xpEarned = onCompleteQuiz({
      category: activeQuiz.id,
      score,
      total,
      percentage,
      passed,
    });

    setAnswers(nextAnswers);
    setFinishedResult({
      category: activeQuiz.id,
      title: activeQuiz.title,
      score,
      total,
      percentage,
      passed,
      xpEarned,
    });
  };

  if (!activeQuiz) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <div className="page-header" style={{ marginBottom: 0 }}>
          <div>
            <h2 className="page-title">Quiz Interactifs</h2>
            <p className="page-subtitle">
              Testez vos connaissances sur {QUIZ_CATEGORIES.length} thématiques.
              Obtenez au moins 60% pour valider le quiz (+20 XP une fois par catégorie).
            </p>
          </div>
          <span className="badge badge-violet" style={{ padding: "8px 14px", fontSize: "0.86rem" }}>
            {passedQuizCategories.length} / {QUIZ_CATEGORIES.length} validés
          </span>
        </div>

        <div className="resources-grid">
          {QUIZ_CATEGORIES.map((catKey) => {
            const quiz = quizzesData[catKey];
            const attempts = quizHistory.filter((q) => q.category === catKey);
            const bestPct = attempts.reduce(
              (max, item) => Math.max(max, item.percentage),
              0,
            );
            const isValidated = passedQuizCategories.includes(catKey);

            return (
              <article
                key={catKey}
                className="card card-hover"
                style={{ display: "flex", flexDirection: "column", gap: "12px" }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span className="badge badge-violet">{catKey}</span>
                  <span
                    className={`badge ${
                      isValidated ? "badge-beginner" : "badge-xp"
                    }`}
                  >
                    {isValidated ? "Validé ✓" : "+20 XP à gagner"}
                  </span>
                </div>

                <h3 style={{ margin: 0, color: "var(--navy-dark)" }}>
                  {quiz.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.88rem",
                    color: "var(--text-muted)",
                    flex: 1,
                  }}
                >
                  {quiz.description}
                </p>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    color: "var(--text-muted)",
                  }}
                >
                  <span>{quiz.questions.length} questions</span>
                  <span>
                    {attempts.length > 0
                      ? `Meilleur score : ${bestPct}%`
                      : "Pas encore tenté"}
                  </span>
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => handleStartQuiz(catKey)}
                >
                  <HelpCircle size={16} /> Commencer le quiz
                </button>
              </article>
            );
          })}
        </div>

        {quizHistory.length > 0 && (
          <section className="card">
            <h3 className="section-title">
              <Award size={19} color="var(--violet)" /> Historique de vos quiz
            </h3>
            <div className="activity-feed">
              {quizHistory.slice(0, 8).map((item) => (
                <div key={item.id} className="activity-row">
                  <div>
                    <strong style={{ color: "var(--navy-dark)" }}>
                      Quiz {item.category}
                    </strong>{" "}
                    <span
                      style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}
                    >
                      — {new Date(item.date).toLocaleDateString("fr-FR")}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span className="badge badge-navy">
                      {item.score} / {item.total}
                    </span>
                    <span
                      className={`badge ${
                        item.passed ? "badge-beginner" : "badge-advanced"
                      }`}
                    >
                      {item.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  if (finishedResult) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <section className="card" style={{ textAlign: "center", padding: "32px 24px" }}>
          <span
            className={`badge ${
              finishedResult.passed ? "badge-beginner" : "badge-intermediate"
            }`}
            style={{ fontSize: "0.85rem", marginBottom: "12px" }}
          >
            {finishedResult.passed ? "Quiz réussi !" : "Score insuffisant (< 60%)"}
          </span>

          <h2 className="page-title">{finishedResult.title}</h2>
          <div
            style={{
              fontSize: "2.8rem",
              fontWeight: 800,
              color: "var(--violet)",
              margin: "12px 0 4px",
            }}
          >
            {finishedResult.score} / {finishedResult.total} ({finishedResult.percentage}%)
          </div>

          <p style={{ margin: "0 auto 18px", maxWidth: "560px", color: "var(--text-muted)" }}>
            {getResultFeedback(finishedResult.percentage)}
          </p>

          {finishedResult.xpEarned > 0 ? (
            <div
              className="alert alert-success"
              style={{ maxWidth: "460px", margin: "0 auto 20px", justifyContent: "center" }}
            >
              <Sparkles size={17} /> Bravo ! +{finishedResult.xpEarned} XP attribués pour ce quiz.
            </div>
          ) : finishedResult.passed ? (
            <div
              className="alert alert-info"
              style={{ maxWidth: "460px", margin: "0 auto 20px", justifyContent: "center" }}
            >
              Les +20 XP de cette catégorie ont déjà été validés précédemment.
            </div>
          ) : null}

          <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => handleStartQuiz(finishedResult.category)}
            >
              <RotateCcw size={16} /> Recommencer le quiz
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setSelectedCategory(null)}
            >
              Choisir une autre catégorie
            </button>
            <Link
              to="/assistant"
              state={{
                initialPrompt: `Fais-moi un résumé clair des notions clés en ${finishedResult.category} pour améliorer mon score au quiz.`,
                resourceContext: finishedResult.category,
              }}
              className="btn btn-navy"
            >
              <Bot size={16} /> Réviser avec l&apos;Assistant IA
            </Link>
          </div>
        </section>

        <section className="card">
          <h3 className="section-title">Correction détaillée des réponses</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {answers.map((ans, index) => (
              <div
                key={ans.questionId}
                className={`quiz-correction-card ${ans.isCorrect ? "correct" : "wrong"}`}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontWeight: 700,
                    color: "var(--navy-dark)",
                    marginBottom: "8px",
                  }}
                >
                  {ans.isCorrect ? (
                    <CheckCircle2 size={18} color="var(--success)" />
                  ) : (
                    <XCircle size={18} color="var(--danger)" />
                  )}
                  <span>
                    Question {index + 1} : {ans.question}
                  </span>
                </div>

                <p style={{ margin: "0 0 4px", fontSize: "0.88rem" }}>
                  <strong>Votre réponse :</strong> {ans.options[ans.chosenIndex]}
                </p>
                {!ans.isCorrect && (
                  <p
                    style={{
                      margin: "0 0 6px",
                      fontSize: "0.88rem",
                      color: "var(--success)",
                    }}
                  >
                    <strong>Bonne réponse :</strong> {ans.options[ans.correctIndex]}
                  </p>
                )}
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.84rem",
                    color: "var(--text-muted)",
                  }}
                >
                  {ans.explanation}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const currentQuestion = activeQuiz.questions[currentIndex];
  const progressPct = Math.round(
    ((currentIndex + 1) / activeQuiz.questions.length) * 100,
  );

  return (
    <div style={{ maxWidth: "760px", margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "14px",
          gap: "10px",
        }}
      >
        <span className="badge badge-violet">{activeQuiz.title}</span>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => setSelectedCategory(null)}
        >
          Quitter le quiz
        </button>
      </div>

      <section className="card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "0.86rem",
            fontWeight: 700,
            color: "var(--text-muted)",
            marginBottom: "8px",
          }}
        >
          <span>
            Question {currentIndex + 1} sur {activeQuiz.questions.length}
          </span>
          <span>{progressPct}%</span>
        </div>
        <div className="progress-track" style={{ marginBottom: "22px" }}>
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <h3
          style={{
            margin: "0 0 18px",
            fontSize: "1.2rem",
            color: "var(--navy-dark)",
          }}
        >
          {currentQuestion.question}
        </h3>

        <div className="quiz-options">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={`${currentQuestion.id}-${idx}`}
              type="button"
              className={`quiz-option-btn ${
                selectedOption === idx ? "selected" : ""
              }`}
              onClick={() => setSelectedOption(idx)}
            >
              <span className="quiz-option-letter">{OPTION_LETTERS[idx]}</span>
              <span>{option}</span>
            </button>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: "22px",
          }}
        >
          <button
            type="button"
            className="btn btn-primary"
            disabled={selectedOption === null}
            onClick={handleNextQuestion}
          >
            {currentIndex + 1 === activeQuiz.questions.length
              ? "Voir le résultat final"
              : "Question suivante"}
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}

export default Quiz;
