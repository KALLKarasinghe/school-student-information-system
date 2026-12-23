export default function StudentProfileSkeleton() {
  return (
    <div className="sp-page" role="status" aria-live="polite" aria-label="Loading student profile">
      <div className="sp-skeleton sp-skeleton-bar" />
      <div className="sp-skeleton sp-skeleton-hero" />
      <div className="sp-info-grid">
        <div className="sp-skeleton sp-skeleton-card" />
        <div className="sp-skeleton sp-skeleton-card" />
      </div>
      <div className="sp-skeleton sp-skeleton-wide" />
      <div className="sp-skeleton sp-skeleton-wide" />
    </div>
  );
}
