
import { useState } from "react";
import HomePage from "./pages/HomePage";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [view, setView] = useState("home");

  if (view === "dashboard") {
    return <Dashboard onBackHome={() => setView("home")} />;
  }

  return <HomePage onOpenDashboard={() => setView("dashboard")} />;
}
