export default function Alert({ children, onDismiss, role = "alert", tone = "error" }) {
  return (
    <div className={`alert alert--${tone}`} role={role} aria-live="polite">
      <span className="alert__icon" aria-hidden="true">
        {tone === "error" ? "!" : "i"}
      </span>
      <p>{children}</p>
      {onDismiss ? (
        <button
          className="alert__dismiss"
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss message"
        >
          ×
        </button>
      ) : null}
    </div>
  );
}
