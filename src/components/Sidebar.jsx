import {
  Shield,
  LayoutDashboard,
  Radio,
  Siren,
  Map,
  BrainCircuit,
  Users,
  Settings,
  Activity,
  ArrowLeft,
} from "lucide-react";

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Disaster Intelligence", icon: BrainCircuit },
  { label: "Incident Monitoring", icon: Activity },
  { label: "SOS Management", icon: Siren },
  { label: "Mesh Network", icon: Radio },
  { label: "Geospatial Map", icon: Map },
  { label: "Response Teams", icon: Users },
];

export default function Sidebar({ active, setActive, onBackHome }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Shield size={24} strokeWidth={1.8} />
        </div>

        <div className="brand-copy">
          <h2>RESQNET<span>.</span></h2>
          <small>DISASTER RESPONSE NETWORK</small>
        </div>
      </div>

      <div className="sidebar-divider" />

      <div className="nav-label">COMMAND WORKSPACE</div>

      <nav className="sidebar-navigation">
        {navigation.map(({ label, icon: Icon }) => (
          <button
            key={label}
            className={`nav-item ${active === label ? "active" : ""}`}
            onClick={() => setActive(label)}
          >
            <Icon size={18} strokeWidth={1.8} />
            <span>{label}</span>
            {active === label && <span className="active-indicator" />}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <button
          className={`nav-item ${active === "Settings" ? "active" : ""}`}
          onClick={() => setActive("Settings")}
        >
          <Settings size={18} />
          <span>Settings</span>
        </button>

        <div className="sidebar-system-card">
          <div className="system-card-top">
            <span className="system-status-dot" />
            <strong>System status</strong>
          </div>
          <p>Prototype environment</p>
          <small>RESQNET · VERSION 1.0</small>
        </div>

        {onBackHome && (
          <button className="back-to-site" onClick={onBackHome}>
            <ArrowLeft size={16} />
            <span>Back to website</span>
          </button>
        )}
      </div>
    </aside>
  );
}