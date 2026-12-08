import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import {
  Bot,
  Send,
  Plus,
  Trash2,
  Sparkles,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Info,
  User,
  Copy,
  Check,
  X,
} from "lucide-react";
import { askAssistant, checkBackendHealth } from "../services/aiService";

const ACTION_MODES = [
  { id: "general", label: "Libre" },
  { id: "explain", label: "Explication" },
  { id: "example", label: "Exemple" },
  { id: "summary", label: "Résumé" },
  { id: "exercise", label: "Exercice" },
  { id: "correction", label: "Correction" },
];

const SUGGESTED_QUESTIONS = [
  "Quelle est la différence entre props et state en React ?",
  "Quel est le rôle du tableau de dépendances dans useEffect ?",
  "Comment fonctionne Flexbox par rapport à CSS Grid ?",
  "Quelle différence entre fetch() et Axios pour gérer les erreurs ?",
  "Donne-moi un exercice simple sur les listes en Python.",
];

function AssistantIA({ chats, onSaveChats, defaultBeginnerAI }) {
  const location = useLocation();
  const initialState = location.state || {};

  const [activeChatId, setActiveChatId] = useState(
    () => chats[0]?.id || "chat-welcome",
  );
  const [input, setInput] = useState(initialState.initialPrompt || "");
  const [resourceContext, setResourceContext] = useState(
    initialState.resourceContext || "",
  );
  const [beginnerMode, setBeginnerMode] = useState(Boolean(defaultBeginnerAI));
  const [actionType, setActionType] = useState("general");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [pendingRetry, setPendingRetry] = useState(null);
  const [copiedMsgId, setCopiedMsgId] = useState(null);
  const [backendStatus, setBackendStatus] = useState({
    checked: false,
    online: false,
    aiConfigured: false,
    provider: "checking",
    model: "",
  });

  const messagesEndRef = useRef(null);

  const refreshHealth = async () => {
    const status = await checkBackendHealth();
    setBackendStatus({ checked: true, ...status });
  };

  useEffect(() => {
    refreshHealth();
  }, []);

  useEffect(() => {
    if (initialState.initialPrompt) {
      setInput(initialState.initialPrompt);
      setResourceContext(initialState.resourceContext || "");
    }
  }, [initialState.initialPrompt, initialState.resourceContext]);

  const activeChat =
    chats.find((chat) => chat.id === activeChatId) || chats[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeChat?.messages?.length, loading]);

  const handleNewChat = () => {
    const newChat = {
      id: `chat-${Date.now()}`,
      title: "Nouvelle discussion",
      createdAt: new Date().toISOString(),
      messages: [
        {
          id: `msg-${Date.now()}`,
          role: "assistant",
          mode: "system",
          content:
            "Nouvelle conversation prête ! Pose-moi une question sur ton cours, demande un résumé, un exemple, un exercice ou une correction.",
          timestamp: new Date().toISOString(),
        },
      ],
    };
    onSaveChats([newChat, ...chats]);
    setActiveChatId(newChat.id);
    setErrorMsg("");
    setPendingRetry(null);
  };

  const handleDeleteChat = (chatId) => {
    const remaining = chats.filter((c) => c.id !== chatId);
    if (remaining.length === 0) {
      const fallbackChat = {
        id: `chat-${Date.now()}`,
        title: "Nouvelle discussion",
        createdAt: new Date().toISOString(),
        messages: [
          {
            id: `msg-${Date.now()}`,
            role: "assistant",
            mode: "system",
            content:
              "Conversation réinitialisée. Comment puis-je t'aider dans tes révisions ?",
            timestamp: new Date().toISOString(),
          },
        ],
      };
      onSaveChats([fallbackChat]);
      setActiveChatId(fallbackChat.id);
      return;
    }

    onSaveChats(remaining);
    if (activeChatId === chatId) {
      setActiveChatId(remaining[0].id);
    }
  };

  const executeAssistantRequest = async ({
    cleanText,
    historyBeforePrompt,
    chatsSnapshot,
    targetChatId,
  }) => {
    setLoading(true);
    try {
      const result = await askAssistant({
        message: cleanText,
        history: historyBeforePrompt,
        beginnerMode,
        actionType,
        resourceContext,
      });

      const assistantMessage = {
        id: `msg-a-${Date.now()}`,
        role: "assistant",
        mode: result.mode || "demo",
        provider: result.provider || "demo",
        model: result.model || "",
        notice: result.notice || "",
        content: result.reply,
        timestamp: new Date().toISOString(),
      };

      onSaveChats(
        chatsSnapshot.map((chat) =>
          chat.id === targetChatId
            ? { ...chat, messages: [...chat.messages, assistantMessage] }
            : chat,
        ),
      );

      setBackendStatus((prev) => ({
        ...prev,
        checked: true,
        online: true,
        aiConfigured: result.mode === "ai",
        provider: result.provider || prev.provider,
        model: result.model || prev.model,
      }));
      setPendingRetry(null);
    } catch (error) {
      setErrorMsg(error.message);
      setPendingRetry({
        cleanText,
        historyBeforePrompt,
        chatsSnapshot,
        targetChatId,
      });
    } finally {
      setLoading(false);
    }
  };

  const sendPrompt = async (promptText) => {
    const cleanText = promptText.trim();
    if (!cleanText || loading || !activeChat) return;

    setErrorMsg("");
    setPendingRetry(null);

    const historyBeforePrompt = activeChat.messages
      .filter((m) => m.mode !== "system")
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }));

    const userMessage = {
      id: `msg-u-${Date.now()}`,
      role: "user",
      content: cleanText,
      timestamp: new Date().toISOString(),
    };

    const updatedMessages = [...activeChat.messages, userMessage];
    const updatedTitle =
      activeChat.title === "Nouvelle discussion" ||
      activeChat.messages.length <= 1
        ? cleanText.slice(0, 38) + (cleanText.length > 38 ? "..." : "")
        : activeChat.title;

    const chatsWithUserMsg = chats.map((chat) =>
      chat.id === activeChat.id
        ? { ...chat, title: updatedTitle, messages: updatedMessages }
        : chat,
    );

    onSaveChats(chatsWithUserMsg);
    setInput("");

    await executeAssistantRequest({
      cleanText,
      historyBeforePrompt,
      chatsSnapshot: chatsWithUserMsg,
      targetChatId: activeChat.id,
    });
  };

  const handleRetry = async () => {
    if (!pendingRetry || loading) return;
    setErrorMsg("");
    await executeAssistantRequest(pendingRetry);
  };

  const handleCopyMessage = async (msgId, content) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedMsgId(msgId);
      setTimeout(() => setCopiedMsgId((prev) => (prev === msgId ? null : prev)), 2000);
    } catch {
      // Clipboard indisponible
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendPrompt(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendPrompt(input);
    }
  };

  return (
    <div>
      <div className="page-header" style={{ marginBottom: "16px" }}>
        <div>
          <h2 className="page-title">Assistant Pédagogique IA</h2>
          <p className="page-subtitle">
            Architecture sécurisée : React → Axios → Backend Node.js/Express →
            API IA.
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          {!backendStatus.checked ? (
            <span className="badge badge-navy">Vérification du backend...</span>
          ) : !backendStatus.online ? (
            <span className="badge badge-advanced">
              <AlertTriangle size={13} /> Backend hors ligne
            </span>
          ) : backendStatus.aiConfigured ? (
            <span className="badge badge-beginner">
              <CheckCircle2 size={13} /> IA connectée ({backendStatus.provider}
              {backendStatus.model ? ` · ${backendStatus.model}` : ""})
            </span>
          ) : (
            <span className="badge badge-intermediate">
              <Info size={13} /> Mode Démonstration (sans clé API)
            </span>
          )}

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={refreshHealth}
          >
            <RefreshCw size={14} /> Tester connexion
          </button>
        </div>
      </div>

      <div className="assistant-shell">
        {/* Historique des conversations */}
        <aside className="chat-sidebar">
          <button
            type="button"
            className="btn btn-primary"
            style={{ width: "100%" }}
            onClick={handleNewChat}
          >
            <Plus size={16} /> Nouveau chat
          </button>

          <div
            style={{
              fontSize: "0.78rem",
              fontWeight: 700,
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.04em",
            }}
          >
            Historique ({chats.length})
          </div>

          <div className="chat-history-list">
            {chats.map((chat) => (
              <div
                key={chat.id}
                className={`chat-history-item ${
                  activeChat?.id === chat.id ? "active" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveChatId(chat.id);
                    setErrorMsg("");
                    setPendingRetry(null);
                  }}
                  style={{
                    flex: 1,
                    border: "none",
                    background: "transparent",
                    textAlign: "left",
                    color: "inherit",
                    fontWeight: "inherit",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    padding: 0,
                  }}
                >
                  {chat.title}
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteChat(chat.id)}
                  aria-label={`Supprimer ${chat.title}`}
                  style={{
                    border: "none",
                    background: "transparent",
                    color: "var(--text-muted)",
                    padding: "2px",
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </aside>

        {/* Zone conversation principale */}
        <section className="chat-main">
          <div className="chat-topbar">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <button
                type="button"
                className={`beginner-toggle ${beginnerMode ? "active" : ""}`}
                onClick={() => setBeginnerMode((prev) => !prev)}
                aria-pressed={beginnerMode}
              >
                <Sparkles size={15} />
                Explain Like I&apos;m a Beginner : {beginnerMode ? "ON" : "OFF"}
              </button>

              {resourceContext && (
                <span className="badge badge-violet" style={{ gap: "6px" }}>
                  Sujet : {resourceContext}
                  <button
                    type="button"
                    onClick={() => setResourceContext("")}
                    aria-label="Retirer le contexte de cours"
                    style={{
                      border: "none",
                      background: "transparent",
                      color: "inherit",
                      padding: 0,
                      display: "inline-flex",
                    }}
                  >
                    <X size={13} />
                  </button>
                </span>
              )}
            </div>

            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {ACTION_MODES.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  className={`btn btn-sm ${
                    actionType === mode.id ? "btn-navy" : "btn-secondary"
                  }`}
                  onClick={() => setActionType(mode.id)}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          <div className="chat-messages">
            {activeChat?.messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-bubble-row ${msg.role === "user" ? "user" : "assistant"}`}
              >
                {msg.role === "assistant" && (
                  <div
                    className="stat-icon"
                    style={{
                      width: "34px",
                      height: "34px",
                      borderRadius: "10px",
                      flexShrink: 0,
                    }}
                  >
                    <Bot size={18} />
                  </div>
                )}

                <div className={`chat-bubble ${msg.role}`}>
                  {msg.role === "assistant" && (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px",
                        marginBottom: msg.mode !== "system" ? "8px" : "4px",
                      }}
                    >
                      <div>
                        {msg.mode === "demo" && (
                          <span
                            style={{
                              padding: "4px 9px",
                              borderRadius: "8px",
                              background: "var(--warning-bg)",
                              color: "#92400e",
                              fontSize: "0.75rem",
                              fontWeight: 700,
                              display: "inline-block",
                            }}
                          >
                            Mode Démonstration (réponse simulée — aucune clé API configurée)
                          </span>
                        )}
                        {msg.mode === "ai" && (
                          <span
                            style={{
                              padding: "4px 9px",
                              borderRadius: "8px",
                              background: "var(--success-bg)",
                              color: "#166534",
                              fontSize: "0.75rem",
                              fontWeight: 700,
                              display: "inline-block",
                            }}
                          >
                            IA en direct ({msg.provider}
                            {msg.model ? ` · ${msg.model}` : ""})
                          </span>
                        )}
                      </div>

                      {msg.mode !== "system" && (
                        <button
                          type="button"
                          className="btn-ghost"
                          style={{ padding: "3px 6px", borderRadius: "6px", fontSize: "0.74rem" }}
                          onClick={() => handleCopyMessage(msg.id, msg.content)}
                          aria-label="Copier la réponse"
                        >
                          {copiedMsgId === msg.id ? (
                            <Check size={13} color="var(--success)" />
                          ) : (
                            <Copy size={13} />
                          )}
                        </button>
                      )}
                    </div>
                  )}

                  <div>{msg.content}</div>
                </div>

                {msg.role === "user" && (
                  <div
                    className="stat-icon"
                    style={{
                      width: "34px",
                      height: "34px",
                      borderRadius: "10px",
                      background: "var(--navy-brand)",
                      color: "#fff",
                      flexShrink: 0,
                    }}
                  >
                    <User size={17} />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="chat-bubble-row assistant">
                <div
                  className="stat-icon"
                  style={{ width: "34px", height: "34px", borderRadius: "10px" }}
                >
                  <Bot size={18} />
                </div>
                <div
                  className="chat-bubble assistant"
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <div className="spinner" />
                  <span style={{ fontWeight: 600, color: "var(--text-muted)" }}>
                    L&apos;assistant réfléchit...
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {errorMsg && (
            <div className="alert alert-error" style={{ margin: "0 18px 10px" }}>
              <span>{errorMsg}</span>
              {pendingRetry && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleRetry}
                  disabled={loading}
                >
                  Réessayer
                </button>
              )}
            </div>
          )}

          <form className="chat-composer" onSubmit={handleSubmit}>
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {SUGGESTED_QUESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: "0.76rem", padding: "5px 10px" }}
                  onClick={() => sendPrompt(suggestion)}
                  disabled={loading}
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <div style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
              <textarea
                rows={2}
                className="form-control"
                placeholder="Posez votre question de cours (Entrée pour envoyer, Maj+Entrée pour nouvelle ligne)..."
                aria-label="Votre question pour l'assistant IA"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={loading}
              />
              <button
                type="submit"
                className="btn btn-primary"
                disabled={!input.trim() || loading}
                style={{ height: "46px" }}
              >
                <Send size={16} /> Poser la question
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}

export default AssistantIA;
