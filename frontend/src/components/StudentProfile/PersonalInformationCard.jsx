import { useMemo } from "react";
import { calculateAge, formatDate } from "./studentProfileUtils";

function InfoRow({ icon, label, value, mono = false, fullWidth = false }) {
  return (
    <div className={`sp-detail-item ${fullWidth ? "sp-detail-span-2" : ""}`}>
      <dt className="sp-detail-label">
        <span className="material-symbols-outlined" aria-hidden="true">
          {icon}
        </span>
        {label}
      </dt>
      <dd className={`sp-detail-value ${mono ? "sp-mono-code" : ""}`}>
        {value || <span className="sp-muted-fallback">Not provided</span>}
      </dd>
    </div>
  );
}

export default function PersonalInformationCard({ student }) {
  const age = useMemo(() => calculateAge(student?.dateOfBirth), [student?.dateOfBirth]);
  const dobText = formatDate(student?.dateOfBirth);
  const ageText = age !== null ? `${age} years old` : "Not available";

  return (
    <section className="sp-card" aria-labelledby="personal-info-heading">
      <div className="sp-card-header">
        <div className="sp-card-title-group">
          <span className="sp-card-icon sp-icon-blue" aria-hidden="true">
            <span className="material-symbols-outlined">badge</span>
          </span>
          <div>
            <h3 id="personal-info-heading" className="sp-card-title">
              Personal Information
            </h3>
            <p className="sp-card-subtitle">Official student identity and placement</p>
          </div>
        </div>
      </div>

      <dl className="sp-detail-grid">
        <InfoRow icon="cake" label="Date of Birth" value={dobText} />
        <InfoRow icon="hourglass_top" label="Calculated Age" value={ageText} />
        <InfoRow icon="wc" label="Gender" value={student?.gender} />
        <InfoRow
          icon="calendar_today"
          label="Admission Date"
          value={formatDate(student?.admissionDate)}
        />
        <InfoRow
          icon="school"
          label="Class Teacher"
          value={student?.classTeacher}
          fullWidth
        />
        <InfoRow
          icon="home"
          label="Residential Address"
          value={student?.address}
          fullWidth
        />
      </dl>
    </section>
  );
}
