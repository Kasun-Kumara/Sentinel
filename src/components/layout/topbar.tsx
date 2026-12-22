import { useLocation } from "react-router-dom";

import {
  Search,
  Bell,
  ChevronDown,
} from "lucide-react";

const pageTitles: Record<string, string> = {
  "/": "Overview",
  "/projects": "Projects",
  "/agents": "Agents",
  "/interception": "Interception & Integrity",
  "/risk": "Risk Assessment",
  "/policies": "Policy Management",
  "/approvals": "Human Oversight",
  "/mep": "MEP & Recovery",
  "/audit": "Audit Logs",
  "/settings": "Settings",
};

function Topbar() {
  const location = useLocation();

  const currentTitle =
    pageTitles[location.pathname] ?? "Dashboard";

  return (
    <header className="topbar">

      <div className="topbar-left">

        <p className="breadcrumb">
          WORKSPACE / <span>{currentTitle}</span>
        </p>

        <h2>{currentTitle}</h2>

      </div>

      <div className="topbar-right">

        <div className="search-box">
          <Search size={17} />

          <input
            type="text"
            placeholder="Search anything..."
          />

          <span className="search-shortcut">
            /
          </span>
        </div>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <div className="profile">

          <div className="avatar">
            KK
          </div>

          <div className="profile-info">
            <p>Administrator</p>
            <span>Workspace Owner</span>
          </div>

          <ChevronDown size={16} />

        </div>

      </div>

    </header>
  );
}

export default Topbar;