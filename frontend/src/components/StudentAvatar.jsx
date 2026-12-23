import { getAvatarTone, getInitials } from "../utils/studentFormatters";
import "./StudentAvatar.css";

/**
 * Displays a circular initials avatar with deterministic accessible colors.
 */
export function StudentAvatar({ name, size = "md" }) {
  const initials = getInitials(name);
  const tone = getAvatarTone(name);

  return (
    <span
      className={`sis-avatar sis-avatar-${size}`}
      style={{ backgroundColor: tone.bg, color: tone.text }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
