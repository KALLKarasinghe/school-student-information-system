import { useEffect, useState } from "react";
import { USER_ROLES, USER_STATUSES } from "../data/mockUsers";

export function ManageUserModal({ user, onClose, onSave, onRemove }) {
  const [role, setRole] = useState(user.role);
  const [status, setStatus] = useState(user.status);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const hasChanges = role !== user.role || status !== user.status;

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSaving(true);
    try {
      await onSave(user.id, { role, status });
    } finally {
      setIsSaving(false);
    }
  }

  async function handleConfirmRemove() {
    setIsSaving(true);
    try {
      await onRemove(user);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div
      className="um-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="manage-user-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="um-modal">
        <div className="um-modal-header">
          <div>
            <h2 id="manage-user-title" className="um-modal-title">
              Manage Staff Account
            </h2>
            <p className="um-modal-subtitle">
              Update role permissions or account access status.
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

        <div className="um-manage-summary">
          <span
            className={`um-avatar um-tone-${user.avatarTone}`}
            aria-hidden="true"
          >
            {user.initials}
          </span>
          <div className="um-manage-meta">
            <p className="um-user-name">{user.fullName}</p>
            <p className="um-user-email">{user.email}</p>
            <p className="um-manage-login">Last login: {user.lastLogin}</p>
          </div>
        </div>

        <form className="um-modal-form" onSubmit={handleSubmit}>
          <div className="um-field">
            <label htmlFor="manage-role" className="um-label">
              Assigned Role
            </label>
            <select
              id="manage-role"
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

          <div className="um-field">
            <span className="um-label">Account Status</span>
            <div className="um-status-group" role="radiogroup" aria-label="Account Status">
              {USER_STATUSES.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="radio"
                  aria-checked={status === item}
                  className={`um-status-option ${status === item ? "is-selected" : ""}`}
                  onClick={() => setStatus(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="um-danger-zone">
            {!confirmRemove ? (
              <div className="um-danger-row">
                <div>
                  <p className="um-danger-title">Remove account</p>
                  <p className="um-danger-desc">
                    Revoke portal access and remove this staff record.
                  </p>
                </div>
                <button
                  type="button"
                  className="um-btn-danger-outline"
                  onClick={() => setConfirmRemove(true)}
                  disabled={isSaving}
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="um-danger-confirm">
                <p className="um-danger-title">
                  Remove {user.fullName} from School Hub?
                </p>
                <div className="um-danger-actions">
                  <button
                    type="button"
                    className="um-btn-secondary"
                    onClick={() => setConfirmRemove(false)}
                    disabled={isSaving}
                  >
                    Keep Account
                  </button>
                  <button
                    type="button"
                    className="um-btn-danger"
                    onClick={handleConfirmRemove}
                    disabled={isSaving}
                  >
                    Confirm Remove
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="um-modal-footer">
            <button
              type="button"
              className="um-btn-secondary"
              onClick={onClose}
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="um-btn-primary"
              disabled={!hasChanges || isSaving}
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ManageUserModal;
