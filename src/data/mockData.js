
export const incidents = [
  {
    id: "INC-001",
    type: "Flood",
    location: "Nagpur, Maharashtra",
    severity: "Critical",
    confidence: 96,
    status: "Verified",
    time: "2 min ago",
  },
  {
    id: "INC-002",
    type: "Fire",
    location: "Pune, Maharashtra",
    severity: "High",
    confidence: 89,
    status: "Under Review",
    time: "8 min ago",
  },
  {
    id: "INC-003",
    type: "Landslide",
    location: "Himachal Pradesh",
    severity: "Moderate",
    confidence: 78,
    status: "Monitoring",
    time: "14 min ago",
  },
];

export const sosRequests = [
  {
    id: "SOS-1042",
    name: "Citizen #1042",
    location: "Nagpur",
    type: "Medical Emergency",
    priority: "Critical",
    time: "1 min ago",
  },
  {
    id: "SOS-1043",
    name: "Citizen #1043",
    location: "Pune",
    type: "Trapped Individual",
    priority: "High",
    time: "3 min ago",
  },
  {
    id: "SOS-1044",
    name: "Citizen #1044",
    location: "Nashik",
    type: "Food & Water",
    priority: "Medium",
    time: "5 min ago",
  },
];

export const activity = [
  {
    title: "Flood detection triggered",
    location: "Nagpur",
    time: "12:42 PM",
    type: "danger",
  },
  {
    title: "SOS message relayed",
    location: "Node #08 → Gateway",
    time: "12:39 PM",
    type: "success",
  },
  {
    title: "Mesh node connected",
    location: "Device #21",
    time: "12:36 PM",
    type: "info",
  },
  {
    title: "Fire incident under review",
    location: "Pune",
    time: "12:30 PM",
    type: "warning",
  },
];
