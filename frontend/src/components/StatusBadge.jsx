import { STUDENT_STATUS } from "../utils/constants";
import "./StatusBadge.css";

const STATUS_CLASS_MAP = {
  [STUDENT_STATUS.ACTIVE]: "is-active",
  [STUDENT_STATUS.INACTIVE]: "is-inactive",
  [STUDENT_STATUS.TRANSFERRED]: "is-transferred",
};

/**
 * Tinted pill badge for student enrollment status (Active, Inactive, Transferred).
 */
export function StatusBadge({ status }) {
  const modifier = STATUS_CLASS_MAP[status] || "is-inactive";
  return (
    <span className={`sis-status-badge ${modifier}`}>
      <span className="sis-status-dot" aria-hidden="true" />
      <span>{status || "Unknown"}</span>
    </span>
  );
}
