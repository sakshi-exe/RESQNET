export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "#DF7956",
}) {
  return (
    <article className="stat-card">
      <div className="stat-card-heading">
        <span>{title}</span>

        <div
          className="stat-icon"
          style={{
            "--stat-accent": color,
            color,
          }}
        >
          {Icon && <Icon size={20} strokeWidth={1.8} />}
        </div>
      </div>

      <div className="stat-card-value">{value}</div>

      <p className="stat-card-subtitle">{subtitle}</p>

      <div
        className="stat-card-accent"
        style={{ background: color }}
      />
    </article>
  );
}