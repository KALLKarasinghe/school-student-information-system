function GuardianRow({ icon, label, value, mono = false, href = "", fullWidth = false }) {
  const hasValue = Boolean(value && String(value).trim());

  return (
    <div className={`sp-detail-item ${fullWidth ? "sp-detail-span-2" : ""}`}>
      <dt className="sp-detail-label">
        <span className="material-symbols-outlined" aria-hidden="true">
          {icon}
        </span>
        {label}
      </dt>
      <dd className={`sp-detail-value ${mono ? "sp-mono-code" : ""}`}>
        {hasValue ? (
          href ? (
            <a className="sp-inline-link" href={href}>
              {value}
            </a>
          ) : (
            value
          )
        ) : (
          <span className="sp-muted-fallback">Not provided</span>
        )}
      </dd>
    </div>
  );
}

export default function GuardianInformationCard({ guardian }) {
  const data = guardian ?? {};
  const hasAnyInfo = Boolean(
    data.name || data.relationship || data.phone || data.nic || data.email
  );

  const sanitizedPhone = data.phone ? data.phone.replace(/[^\d+]/g, "") : "";

  return (
    <section className="sp-card" aria-labelledby="guardian-info-heading">
      <div className="sp-card-header">
        <div className="sp-card-title-group">
          <span className="sp-card-icon sp-icon-indigo" aria-hidden="true">
            <span className="material-symbols-outlined">family_restroom</span>
          </span>
          <div>
            <h3 id="guardian-info-heading" className="sp-card-title">
              Guardian Information
            </h3>
            <p className="sp-card-subtitle">Primary parent or emergency contact</p>
          </div>
        </div>
      </div>

      {!hasAnyInfo ? (
        <div className="sp-empty-state">
          <span className="material-symbols-outlined" aria-hidden="true">
            contact_emergency
          </span>
          <p>Guardian information is unavailable for this student.</p>
        </div>
      ) : (
        <dl className="sp-detail-grid">
          <GuardianRow icon="person" label="Guardian Name" value={data.name} />
          <GuardianRow
            icon="diversity_3"
            label="Relationship"
            value={data.relationship}
          />
          <GuardianRow
            icon="call"
            label="Primary Phone"
            value={data.phone}
            mono
            href={sanitizedPhone ? `tel:${sanitizedPhone}` : ""}
          />
          <GuardianRow
            icon="credit_card"
            label="Guardian NIC"
            value={data.nic}
            mono
          />
          <GuardianRow
            icon="mail"
            label="Email Address"
            value={data.email}
            href={data.email ? `mailto:${data.email}` : ""}
            fullWidth
          />
        </dl>
      )}
    </section>
  );
}
