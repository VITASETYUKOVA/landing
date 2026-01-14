export default function ServiceCard({ title, icon, showDivider }) {
  return (
    <div className="service-card">
      <img src={icon} alt={title || "Service"} className="service-icon" />
      {title && <h3 className="service-title">{title}</h3>}
      {showDivider && <div className="card-divider"></div>}
    </div>
  );
}