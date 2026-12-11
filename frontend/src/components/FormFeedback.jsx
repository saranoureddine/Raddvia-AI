
import "./FormFeedback.css";

export function FormAlert({
  message,
  type = "error",
  onClose,
}) {
  if (!message) return null;

  return (
    <div
      className={`form-alert form-alert--${type}`}
      role={type === "error" ? "alert" : "status"}
    >
      <span className="form-alert__icon" aria-hidden="true">
        {type === "error" ? "!" : "✓"}
      </span>

      <span className="form-alert__message">
        {message}
      </span>

      {onClose && (
        <button
          type="button"
          className="form-alert__close"
          onClick={onClose}
          aria-label="Dismiss message"
        >
          ×
        </button>
      )}
    </div>
  );
}

export function FieldError({ message, id }) {
  if (!message) return null;

  return (
    <p className="form-field-error" id={id}>
      {message}
    </p>
  );
}
