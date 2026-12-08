import { CheckCircle2, Info, Sparkles, X } from "lucide-react";

function ToastContainer({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-stack" role="region" aria-label="Notifications rapides">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-item toast-${toast.variant || "info"}`}>
          <div className="toast-icon">
            {toast.variant === "xp" ? (
              <Sparkles size={16} />
            ) : toast.variant === "success" ? (
              <CheckCircle2 size={16} />
            ) : (
              <Info size={16} />
            )}
          </div>
          <div className="toast-body">
            <div className="toast-title">{toast.title}</div>
            {toast.message && <div className="toast-message">{toast.message}</div>}
          </div>
          <button
            type="button"
            className="toast-close"
            onClick={() => onDismiss(toast.id)}
            aria-label="Fermer la notification"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}

export default ToastContainer;
