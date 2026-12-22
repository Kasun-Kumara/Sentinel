import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  FolderKanban,
  Bot,
  ShieldCheck,
  Gauge,
  BookOpen,
  UserCheck,
  FileSearch,
  History,
  Settings,
  Shield,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

type NavigationItem = {
    label: string;
    path: string;
    icon: LucideIcon;
    end?: boolean;
}

// Main navigation items
const workspaceItems: NavigationItem[] = [
  {
    label: "Overview",
    path: "/",
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: "Projects",
    path: "/projects",
    icon: FolderKanban,
  },
  {
    label: "Agents",
    path: "/agents",
    icon: Bot,
  },
];

// Governance module navigation
const governanceItems: NavigationItem[] = [
  {
    label: "Interception & Integrity",
    path: "/interception",
    icon: ShieldCheck,
  },
  {
    label: "Risk Assessment",
    path: "/risk",
    icon: Gauge,
  },
  {
    label: "Policy Management",
    path: "/policies",
    icon: BookOpen,
  },
  {
    label: "Human Oversight",
    path: "/approvals",
    icon: UserCheck,
  },
  {
    label: "MEP & Recovery",
    path: "/mep",
    icon: FileSearch,
  },
  {
    label: "Audit Logs",
    path: "/audit",
    icon: History,
  },
];

function NavigationLink({
  item,
}: {
  item: NavigationItem;
}) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      end={item.end}
      className={({ isActive }) =>
        `sidebar-link ${isActive ? "active" : ""}`
      }
    >
      <Icon size={18} strokeWidth={1.8} />

      <span>{item.label}</span>
    </NavLink>
  );
}


// Main Sidebar component
function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Brand */}
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Shield size={22} />
        </div>

        <span>sentinel<span className="brand-dot">.</span></span>
      </div>

      {/* Workspace */}
      <div className="sidebar-section">

        <p className="sidebar-heading">WORKSPACE</p>

        {workspaceItems.map((item) => (
          <NavigationLink
            key={item.path}
            item={item}
          />
        ))}

      </div>

      {/* Governance */}
      <div className="sidebar-section">

        <p className="sidebar-heading">
          GOVERNANCE
        </p>

        {governanceItems.map((item) => (
          <NavigationLink
            key={item.path}
            item={item}
          />
        ))}

      </div>

      {/* Settings */}
      <div className="sidebar-bottom">

        <NavigationLink
          item={{
            label: "Settings",
            path: "/settings",
            icon: Settings,
          }}
        />

        <div className="system-status">
          <span className="status-dot"></span>

          <div>
            <p>System Status</p>
            <span>Ready for monitoring</span>
          </div>
        </div>

      </div>

    </aside>
  );
}

export default Sidebar;