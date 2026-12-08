function StatCard({ icon: Icon, label, value, hint, iconBg, iconColor }) {
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span className="stat-label">{label}</span>
        <div
          className="stat-icon"
          style={{
            backgroundColor: iconBg || "var(--lavender)",
            color: iconColor || "var(--violet)",
          }}
        >
          <Icon size={20} />
        </div>
      </div>
      <div className="stat-value">{value}</div>
      {hint && <span className="stat-hint">{hint}</span>}
    </article>
  );
}

export default StatCard;
