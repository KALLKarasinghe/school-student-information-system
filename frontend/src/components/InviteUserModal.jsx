import { useEffect, useState } from "react";
import { USER_ROLES } from "../data/mockUsers";
import { isValidEmail } from "../services/userService";

export function InviteUserModal({ existingEmails, onClose, onInvite }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(USER_ROLES[1]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function validate() {
    const nextErrors = {};
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (trimmedName.length < 2) {
      nextErrors.fullName = "Please enter the staff member's full name.";
    }

    if (!trimmedEmail) {
      nextErrors.email = "Email address is required.";
    } else if (!isValidEmail(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    } else if (existingEmails.includes(trimmedEmail)) {
      nextErrors.email = "A staff account with this email already exists.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await onInvite({
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        role,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className="um-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="invite-user-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="um-modal">
        <div className="um-modal-header">
          <div>
            <h2 id="invite-user-title" className="um-modal-title">
              Invite Staff Member
            </h2>
            <p className="um-modal-subtitle">
              Send a portal invitation and assign their initial role.
            </p>
          </div>
          <button
            type="button"
            className="um-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form className="um-modal-form" onSubmit={handleSubmit} noValidate>
          <div className="um-field">
            <label htmlFor="invite-full-name" className="um-label">
              Full Name <span className="um-required">*</span>
            </label>
            <input
              id="invite-full-name"
              type="text"
              className={`um-input ${errors.fullName ? "is-invalid" : ""}`}
              placeholder="e.g., Ms. Nadeesha Perera"
              value={fullName}
              onChange={(event) => {
                setFullName(event.target.value);
                if (errors.fullName) {
                  setErrors((prev) => ({ ...prev, fullName: "" }));
                }
              }}
              autoFocus
            />
            {errors.fullName && (
              <p className="um-field-error">{errors.fullName}</p>
            )}
          </div>

          <div className="um-field">
            <label htmlFor="invite-email" className="um-label">
              Staff Email <span className="um-required">*</span>
            </label>
            <input
              id="invite-email"
              type="email"
              className={`um-input ${errors.email ? "is-invalid" : ""}`}
              placeholder="name@schoolhub.lk"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: "" }));
                }
              }}
            />
            {errors.email && <p className="um-field-error">{errors.email}</p>}
          </div>

          <div className="um-field">
            <label htmlFor="invite-role" className="um-label">
              Role <span className="um-required">*</span>
            </label>
            <select
              id="invite-role"
              className="um-input"
              value={role}
              onChange={(event) => setRole(event.target.value)}
            >
              {USER_ROLES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="um-modal-footer">
            <button
              type="button"
              className="um-btn-secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="um-btn-primary"
              disabled={isSubmitting}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                send
              </span>
              <span>{isSubmitting ? "Sending..." : "Send Invite"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default InviteUserModal;
