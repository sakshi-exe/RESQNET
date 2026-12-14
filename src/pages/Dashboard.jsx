import { useState } from "react";

import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Clock3,
  CloudRain,
  Flame,
  Heart,
  MapPin,
  Radio,
  RefreshCw,
  Search,
  ShieldCheck,
  Siren,
  Users,
  Wifi,
  WifiOff,
  Wind,
  Zap,
} from "lucide-react";


import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import "./Dashboard.css";
import "./DashboardEnhancements.css";

const incidents = [
  {
    id: "INC-0241",
    type: "Flood",
    location: "Nagpur, Maharashtra",
    severity: "Critical",
    status: "Monitoring",
    time: "10:42 AM",
    icon: CloudRain,
  },
  {
    id: "INC-0240",
    type: "Wildfire",
    location: "Forest Zone, Gadchiroli",
    severity: "High",
    status: "Response active",
    time: "10:18 AM",
    icon: Flame,
  },
  {
    id: "INC-0239",
    type: "Heavy Rainfall",
    location: "Wardha, Maharashtra",
    severity: "Moderate",
    status: "Under review",
    time: "09:55 AM",
    icon: CloudRain,
  },
  {
    id: "INC-0238",
    type: "Cyclone Watch",
    location: "Coastal monitoring zone",
    severity: "High",
    status: "Monitoring",
    time: "09:30 AM",
    icon: Wind,
  },
];

const sosRequests = [
  {
    id: "SOS-1082",
    person: "Citizen Request A",
    location: "Civil Lines, Nagpur",
    priority: "Critical",
    people: 3,
    status: "Awaiting response",
  },
  {
    id: "SOS-1081",
    person: "Citizen Request B",
    location: "Wardha Road, Nagpur",
    priority: "High",
    people: 2,
    status: "Team assigned",
  },
  {
    id: "SOS-1080",
    person: "Citizen Request C",
    location: "Gadchiroli",
    priority: "Medium",
    people: 1,
    status: "In progress",
  },
];

const teams = [
  {
    name: "Alpha Rescue",
    members: 8,
    location: "Nagpur",
    status: "Available",
    specialty: "Urban Search & Rescue",
  },
  {
    name: "Delta Response",
    members: 6,
    location: "Wardha",
    status: "On mission",
    specialty: "Flood Response",
  },
  {
    name: "Echo Medical",
    members: 5,
    location: "Gadchiroli",
    status: "Available",
    specialty: "Medical Assistance",
  },
  {
    name: "Bravo Support",
    members: 7,
    location: "Amravati",
    status: "Standby",
    specialty: "Emergency Logistics",
  },
];

const navInfo = {
  Overview: {
    eyebrow: "COMMAND CENTER",
    title: "Overview",
    description: "A consolidated view of the RESQNET prototype environment.",
  },
  "Disaster Intelligence": {
    eyebrow: "AI & RISK ANALYSIS",
    title: "Disaster Intelligence",
    description: "Explore disaster risk indicators and simulated AI assessments.",
  },
  "Incident Monitoring": {
    eyebrow: "SITUATIONAL AWARENESS",
    title: "Incident Monitoring",
    description: "Review incident reports, severity and response status.",
  },
  "SOS Management": {
    eyebrow: "EMERGENCY ASSISTANCE",
    title: "SOS Management",
    description: "Review and prioritize simulated citizen emergency requests.",
  },
  "Mesh Network": {
    eyebrow: "COMMUNICATION BEYOND NETWORKS",
    title: "Mesh Network",
    description: "Explore an offline-first peer-to-peer communication simulation.",
  },
  "Geospatial Map": {
    eyebrow: "GEOSPATIAL INTELLIGENCE",
    title: "Geospatial Map",
    description: "Explore illustrative incident locations and response zones.",
  },
  "Response Teams": {
    eyebrow: "FIELD OPERATIONS",
    title: "Response Teams",
    description: "View response team availability and assigned operations.",
  },
  Settings: {
    eyebrow: "CONFIGURATION",
    title: "Settings",
    description: "Prototype environment information and preferences.",
  },
};

function SectionHeading({ title, subtitle, action }) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function Status({ children, type = "neutral" }) {
  return <span className={`status-tag ${type}`}>{children}</span>;
}

function Overview({ setActive }) {
  return (
    <>
      <div className="overview-banner">
        <div>
          <span className="banner-eyebrow">
            <ShieldCheck size={14} /> RESQNET COMMAND CENTER
          </span>
          <h2>Preparedness starts with awareness.</h2>
          <p>
            Monitor simulated disaster indicators, emergency requests and
            communication readiness from one workspace.
          </p>
        </div>
        <div className="banner-symbol">
          <ShieldCheck size={58} />
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Active Incidents"
          value="12"
          subtitle="Illustrative incident count"
          icon={AlertTriangle}
          color="#D88D42"
        />
        <StatCard
          title="SOS Requests"
          value="08"
          subtitle="Simulated requests"
          icon={Siren}
          color="#DB6670"
        />
        <StatCard
          title="Response Teams"
          value="06"
          subtitle="Demo team registry"
          icon={Users}
          color="#3978E8"
        />
        <StatCard
          title="Mesh Nodes"
          value="24"
          subtitle="Simulated network nodes"
          icon={Radio}
          color="#42A486"
        />
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <SectionHeading
            title="Recent Incidents"
            subtitle="Illustrative incident feed"
            action={
              <button
                className="text-button"
                onClick={() => setActive("Incident Monitoring")}
              >
                View all <ArrowUpRight size={15} />
              </button>
            }
          />

          {incidents.slice(0, 3).map((item) => {
            const Icon = item.icon;
            return (
              <div className="incident-row" key={item.id}>
                <div className="incident-indicator">
                  <Icon size={19} />
                </div>
                <div className="incident-info">
                  <strong>{item.type}</strong>
                  <span><MapPin size={12} /> {item.location}</span>
                  <small>{item.id} · {item.time}</small>
                </div>
                <Status type={item.severity.toLowerCase()}>
                  {item.severity}
                </Status>
              </div>
            );
          })}
        </section>

        <section className="panel network-panel">
          <SectionHeading
            title="Mesh Network"
            subtitle="Offline communication simulation"
            action={<Status type="success">Demo active</Status>}
          />

          <NetworkVisual />

          <div className="network-metrics">
            <div><strong>24</strong><span>Nodes</span></div>
            <div><strong>18</strong><span>Connected</span></div>
            <div><strong>06</strong><span>Relays</span></div>
          </div>
          <button
            className="panel-action"
            onClick={() => setActive("Mesh Network")}
          >
            Explore network <ArrowUpRight size={15} />
          </button>
        </section>
      </div>

      <div className="dashboard-grid lower-grid">
        <section className="panel">
          <SectionHeading
            title="Emergency Requests"
            subtitle="Sample SOS queue"
            action={
              <button
                className="text-button"
                onClick={() => setActive("SOS Management")}
              >
                Manage <ArrowUpRight size={15} />
              </button>
            }
          />
          {sosRequests.slice(0, 2).map((request) => (
            <div className="sos-row" key={request.id}>
              <div>
                <strong>{request.id}</strong>
                <span>{request.location}</span>
              </div>
              <Status type={request.priority.toLowerCase()}>
                {request.priority}
              </Status>
            </div>
          ))}
        </section>

        <section className="panel">
          <SectionHeading title="System Activity" subtitle="Sample activity log" />
          <ActivityItem color="success" title="Mesh node registered" time="10:42 AM" />
          <ActivityItem color="warning" title="Flood risk assessment updated" time="10:18 AM" />
          <ActivityItem color="info" title="Response team status changed" time="09:55 AM" />
        </section>
      </div>
    </>
  );
}

function ActivityItem({ color, title, time }) {
  return (
    <div className="activity-row">
      <span className={`activity-dot ${color}`} />
      <div><strong>{title}</strong><small>{time}</small></div>
    </div>
  );
}

function NetworkVisual() {
  return (
    <div className="network-visual">
      <div className="network-ring ring-two" />
      <div className="network-ring ring-one" />
      <div className="network-center">
        <Radio size={25} />
        <span>RESQNET</span>
      </div>
      {["node-one", "node-two", "node-three", "node-four", "node-five"].map(
        (node) => <span key={node} className={`network-node ${node}`} />
      )}
    </div>
  );
}

function Intelligence() {
  const risks = [
    { name: "Flood Risk", score: 82, level: "High", color: "#D96B70" },
    { name: "Wildfire Risk", score: 64, level: "Moderate", color: "#D99A4D" },
    { name: "Cyclone Risk", score: 48, level: "Moderate", color: "#D99A4D" },
    { name: "Landslide Risk", score: 27, level: "Low", color: "#48A987" },
    { name: "Earthquake Risk", score: 18, level: "Low", color: "#48A987" },
  ];

  return (
    <>
      <div className="notice-banner">
        <BrainCircuit size={20} />
        <div>
          <strong>AI assessment preview</strong>
          <p>
            These scores are illustrative demo values, not live forecasts or
            validated predictions.
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard title="Risk Categories" value="05" subtitle="Disaster types represented" icon={Activity} color="#3978E8" />
        <StatCard title="High Risk Signals" value="01" subtitle="Illustrative assessment" icon={AlertTriangle} color="#D96B70" />
        <StatCard title="Data Sources" value="03" subtitle="Demo source categories" icon={Radio} color="#42A486" />
        <StatCard title="Model Status" value="Demo" subtitle="No live AI inference connected" icon={BrainCircuit} color="#9875D4" />
      </div>

      <section className="panel">
        <SectionHeading
          title="Disaster Risk Assessment"
          subtitle="Illustrative risk index · 0–100"
          action={<Status type="info">Simulated</Status>}
        />
        <div className="risk-list">
          {risks.map((risk) => (
            <div className="risk-item" key={risk.name}>
              <div className="risk-label">
                <strong>{risk.name}</strong>
                <Status type={risk.level.toLowerCase()}>{risk.level}</Status>
              </div>
              <div className="risk-track">
                <div
                  className="risk-fill"
                  style={{ width: `${risk.score}%`, background: risk.color }}
                />
              </div>
              <span className="risk-score">{risk.score}/100</span>
            </div>
          ))}
        </div>
      </section>

      <div className="dashboard-grid lower-grid">
        <section className="panel">
          <SectionHeading title="Assessment Pipeline" subtitle="Conceptual workflow" />
          {["Data collection", "Preprocessing", "Risk classification", "Alert generation"].map((step, index) => (
            <div className="pipeline-step" key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{step}</strong>
              <CheckCircle2 size={17} />
            </div>
          ))}
        </section>
        <section className="panel">
          <SectionHeading title="Supported Disaster Types" subtitle="Current prototype scope" />
          <div className="category-chips">
            <span><CloudRain size={15} /> Floods</span>
            <span><Activity size={15} /> Earthquakes</span>
            <span><Flame size={15} /> Fires</span>
            <span><MountainIcon /> Landslides</span>
            <span><Wind size={15} /> Cyclones</span>
          </div>
        </section>
      </div>
    </>
  );
}

function MountainIcon() {
  return <Activity size={15} />;
}

function Incidents() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = incidents.filter((item) => {
    const matchesFilter = filter === "All" || item.severity === filter;
    const matchesQuery = `${item.id} ${item.type} ${item.location}`
      .toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  return (
    <section className="panel">
      <SectionHeading
        title="Incident Register"
        subtitle="Sample incident records for demonstration"
        action={<Status type="info">Demo records</Status>}
      />

      <div className="table-toolbar">
        <div className="search-field">
          <Search size={16} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search incidents..."
          />
        </div>
        <select value={filter} onChange={(event) => setFilter(event.target.value)}>
          <option>All</option>
          <option>Critical</option>
          <option>High</option>
          <option>Moderate</option>
        </select>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Incident ID</th>
              <th>Type</th>
              <th>Location</th>
              <th>Severity</th>
              <th>Status</th>
              <th>Reported</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id}>
                <td><strong>{item.id}</strong></td>
                <td>{item.type}</td>
                <td>{item.location}</td>
                <td><Status type={item.severity.toLowerCase()}>{item.severity}</Status></td>
                <td>{item.status}</td>
                <td>{item.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="empty-state">No matching incidents found.</p>}
      </div>
    </section>
  );
}

function SOSManagement() {
  const [requests, setRequests] = useState(sosRequests);

  const updateStatus = (id) => {
    setRequests((current) =>
      current.map((request) =>
        request.id === id
          ? { ...request, status: request.status === "Acknowledged" ? "Awaiting response" : "Acknowledged" }
          : request
      )
    );
  };

  return (
    <>
      <div className="notice-banner warning-notice">
        <Siren size={20} />
        <div>
          <strong>Prototype SOS queue</strong>
          <p>These are sample requests. No real emergency service is contacted.</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard title="Total Requests" value="08" subtitle="Illustrative queue" icon={Siren} color="#D96B70" />
        <StatCard title="Critical Priority" value="02" subtitle="Sample requests" icon={AlertTriangle} color="#D96B70" />
        <StatCard title="Teams Assigned" value="04" subtitle="Demo assignments" icon={Users} color="#3978E8" />
        <StatCard title="Resolved" value="03" subtitle="Sample records" icon={CheckCircle2} color="#42A486" />
      </div>

      <section className="panel">
        <SectionHeading title="Emergency Request Queue" subtitle="Review and acknowledge sample requests" />
        {requests.map((request) => (
          <div className="request-card" key={request.id}>
            <div className="request-icon"><Heart size={20} /></div>
            <div className="request-details">
              <strong>{request.id} · {request.person}</strong>
              <span><MapPin size={13} /> {request.location}</span>
              <small>{request.people} people reported in this sample request</small>
            </div>
            <Status type={request.priority.toLowerCase()}>{request.priority}</Status>
            <div className="request-actions">
              <span>{request.status}</span>
              <button onClick={() => updateStatus(request.id)}>
                {request.status === "Acknowledged" ? "Undo" : "Acknowledge"}
              </button>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}

function MeshNetwork() {
  const [connected, setConnected] = useState(true);
  const [messages, setMessages] = useState([
    "Node A discovered nearby peer Node B.",
    "Message relay simulation completed.",
    "Node C joined the demo network.",
  ]);

  const simulate = () => {
    setMessages((current) => [
      `New simulated relay event at ${new Date().toLocaleTimeString()}`,
      ...current,
    ].slice(0, 5));
  };

  return (
    <>
      <div className="notice-banner">
        <Radio size={20} />
        <div>
          <strong>Offline communication concept demo</strong>
          <p>This visual simulation does not connect to Bluetooth, Wi-Fi Direct or real devices.</p>
        </div>
      </div>

      <div className="mesh-layout">
        <section className="panel">
          <SectionHeading
            title="Peer-to-Peer Network"
            subtitle="Illustrative node topology"
            action={<Status type={connected ? "success" : "danger"}>{connected ? "Connected" : "Disconnected"}</Status>}
          />
          <div className={`mesh-stage ${connected ? "" : "mesh-offline"}`}>
            <div className="mesh-link link-a" />
            <div className="mesh-link link-b" />
            <div className="mesh-link link-c" />
            <div className="mesh-link link-d" />
            <div className="mesh-hub"><Radio size={28} /><span>Relay</span></div>
            <div className="mesh-device device-a"><Wifi size={19} /><span>Node A</span></div>
            <div className="mesh-device device-b"><Wifi size={19} /><span>Node B</span></div>
            <div className="mesh-device device-c"><Wifi size={19} /><span>Node C</span></div>
            <div className="mesh-device device-d"><Wifi size={19} /><span>Node D</span></div>
          </div>
          <div className="mesh-controls">
            <button className="primary-action" onClick={() => setConnected((value) => !value)}>
              {connected ? <WifiOff size={16} /> : <Wifi size={16} />}
              {connected ? "Simulate network loss" : "Restore demo network"}
            </button>
            <button className="secondary-action" onClick={simulate}>
              <RefreshCw size={16} /> Simulate relay
            </button>
          </div>
        </section>

        <section className="panel">
          <SectionHeading title="Network Metrics" subtitle="Demo values" />
          <div className="metric-line"><span>Available nodes</span><strong>{connected ? "04" : "01"}</strong></div>
          <div className="metric-line"><span>Relay hops</span><strong>{connected ? "02" : "00"}</strong></div>
          <div className="metric-line"><span>Network state</span><strong>{connected ? "Online" : "Limited"}</strong></div>
          <div className="mesh-note">
            <Zap size={18} />
            <p>In a real implementation, nearby devices could relay messages without relying on central internet infrastructure.</p>
          </div>
        </section>
      </div>

      <section className="panel">
        <SectionHeading title="Network Event Log" subtitle="Locally generated demo events" />
        {messages.map((message, index) => (
          <div className="pipeline-step" key={`${message}-${index}`}>
            <span><Clock3 size={14} /></span>
            <strong>{message}</strong>
            <Status type="success">Demo</Status>
          </div>
        ))}
      </section>
    </>
  );
}

function GeospatialMap() {
  const [selected, setSelected] = useState("Nagpur");

  const places = [
    { name: "Nagpur", x: 51, y: 45, type: "Critical", detail: "Illustrative flood incident" },
    { name: "Wardha", x: 25, y: 65, type: "Moderate", detail: "Illustrative rainfall watch" },
    { name: "Gadchiroli", x: 76, y: 32, type: "High", detail: "Illustrative wildfire watch" },
    { name: "Amravati", x: 31, y: 24, type: "Low", detail: "Illustrative monitoring zone" },
  ];

  const activePlace = places.find((place) => place.name === selected);

  return (
    <>
      <div className="notice-banner">
        <MapPin size={20} />
        <div>
          <strong>Illustrative geospatial view</strong>
          <p>Not a live map, verified incident feed or navigational safety tool.</p>
        </div>
      </div>

      <div className="map-layout">
        <section className="panel map-panel">
          <SectionHeading title="Regional Situation Map" subtitle="Schematic demonstration of incident zones" />
          <div className="schematic-map">
            <div className="map-grid-lines" />
            <div className="map-river" />
            {places.map((place) => (
              <button
                key={place.name}
                className={`map-marker ${place.type.toLowerCase()} ${selected === place.name ? "selected" : ""}`}
                style={{ left: `${place.x}%`, top: `${place.y}%` }}
                onClick={() => setSelected(place.name)}
                aria-label={`Select ${place.name}`}
              >
                <span />
                <small>{place.name}</small>
              </button>
            ))}
            <div className="map-label">DEMO REGION · MAHARASHTRA</div>
          </div>
          <div className="map-legend">
            <span><i className="legend-dot critical" /> Critical</span>
            <span><i className="legend-dot high" /> High</span>
            <span><i className="legend-dot moderate" /> Moderate</span>
            <span><i className="legend-dot low" /> Low</span>
          </div>
        </section>

        <section className="panel">
          <SectionHeading title="Selected Zone" subtitle="Illustrative location details" />
          {activePlace && (
            <div className="selected-zone">
              <span className="zone-icon"><MapPin size={22} /></span>
              <h3>{activePlace.name}</h3>
              <Status type={activePlace.type.toLowerCase()}>{activePlace.type} watch</Status>
              <p>{activePlace.detail}</p>
            </div>
          )}
          <div className="metric-line"><span>Mapped zones</span><strong>04</strong></div>
          <div className="metric-line"><span>Data freshness</span><strong>Demo</strong></div>
        </section>
      </div>
    </>
  );
}

function ResponseTeams() {
  const [teamFilter, setTeamFilter] = useState("All");
  const filtered = teams.filter((team) => teamFilter === "All" || team.status === teamFilter);

  return (
    <>
      <div className="stats-grid">
        <StatCard title="Registered Teams" value="06" subtitle="Illustrative registry" icon={Users} color="#3978E8" />
        <StatCard title="Available" value="03" subtitle="Sample status" icon={CheckCircle2} color="#42A486" />
        <StatCard title="On Mission" value="02" subtitle="Sample status" icon={Activity} color="#D99A4D" />
        <StatCard title="Total Members" value="26" subtitle="Illustrative count" icon={Heart} color="#9875D4" />
      </div>

      <section className="panel">
        <SectionHeading
          title="Response Team Directory"
          subtitle="Illustrative field team records"
          action={
            <select value={teamFilter} onChange={(event) => setTeamFilter(event.target.value)}>
              <option>All</option>
              <option>Available</option>
              <option>On mission</option>
              <option>Standby</option>
            </select>
          }
        />
        <div className="team-grid">
          {filtered.map((team) => (
            <article className="team-card" key={team.name}>
              <div className="team-avatar"><Users size={23} /></div>
              <Status type={team.status === "Available" ? "success" : team.status === "On mission" ? "warning" : "info"}>
                {team.status}
              </Status>
              <h3>{team.name}</h3>
              <p>{team.specialty}</p>
              <div className="team-meta">
                <span><MapPin size={13} /> {team.location}</span>
                <span><Users size={13} /> {team.members} members</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function SettingsPage() {
  return (
    <section className="panel settings-panel">
      <SectionHeading title="Prototype Settings" subtitle="Environment information" />
      <div className="metric-line"><span>Application</span><strong>RESQNET</strong></div>
      <div className="metric-line"><span>Version</span><strong>1.0 Prototype</strong></div>
      <div className="metric-line"><span>Environment</span><strong>Local Demo</strong></div>
      <div className="metric-line"><span>Live data connection</span><strong>Not connected</strong></div>
      <div className="metric-line"><span>Emergency service integration</span><strong>Not connected</strong></div>
    </section>
  );
}

export default function Dashboard({ onBackHome }) {
  const [active, setActive] = useState("Overview");
  const page = navInfo[active];

  const renderPage = () => {
    switch (active) {
      case "Overview":
        return <Overview setActive={setActive} />;
      case "Disaster Intelligence":
        return <Intelligence />;
      case "Incident Monitoring":
        return <Incidents />;
      case "SOS Management":
        return <SOSManagement />;
      case "Mesh Network":
        return <MeshNetwork />;
      case "Geospatial Map":
        return <GeospatialMap />;
      case "Response Teams":
        return <ResponseTeams />;
      case "Settings":
        return <SettingsPage />;
      default:
        return <Overview setActive={setActive} />;
    }
  };

  return (
    <div className="app-shell">
      <Sidebar
        active={active}
        setActive={setActive}
        onBackHome={onBackHome}
      />

      <main className="main-content dashboard-main">
        <header className="topbar">
          <div>
            <span className="eyebrow">{page.eyebrow}</span>
            <h1>{page.title}</h1>
            <p className="page-description">{page.description}</p>
          </div>

          <div className="top-actions">
            <span className="demo-pill">
              <span className="demo-dot" /> DEMO ENVIRONMENT
            </span>
            <div className="user-avatar">R</div>
          </div>
        </header>

        <div className="demo-disclaimer">
          <AlertTriangle size={15} />
          Prototype view · All displayed incidents, locations, risk scores and SOS requests are simulated.
        </div>

        <div className="page-content" key={active}>
          {renderPage()}
        </div>

        <footer className="dashboard-footer">
          <span>RESQNET · INTELLIGENT DISASTER COMMUNICATION</span>
          <span>Prototype v1.0 · Demo data only</span>
        </footer>
      </main>
    </div>
  );
}
