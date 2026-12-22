import {
  FolderKanban,
  Bot,
  Clock3,
  ShieldAlert,
  Activity,
  ArrowUpRight,
} from "lucide-react";

import StatCard from "../components/shared/StatCard";

// Sample dashboard data
// Later, these values will come from FastAPI.

const statistics = [
  {
    title: "Active Projects",
    value: "04",
    description: "Projects in workspace",
    icon: FolderKanban,
    color: "purple",
  },
  {
    title: "Registered Agents",
    value: "12",
    description: "Connected AI agents",
    icon: Bot,
    color: "blue",
  },
  {
    title: "Pending Approvals",
    value: "08",
    description: "Waiting for review",
    icon: Clock3,
    color: "orange",
  },
  {
    title: "Blocked Actions",
    value: "03",
    description: "Blocked by governance",
    icon: ShieldAlert,
    color: "red",
  },
] as const;


const activities = [
  {
    action: "Database update requested",
    agent: "Database Agent",
    risk: "HIGH",
    status: "Pending",
  },
  {
    action: "Document retrieval completed",
    agent: "Research Agent",
    risk: "LOW",
    status: "Completed",
  },
  {
    action: "Payment execution blocked",
    agent: "Payment Agent",
    risk: "CRITICAL",
    status: "Blocked",
  },
  {
    action: "Customer information updated",
    agent: "Customer Agent",
    risk: "MEDIUM",
    status: "Approved",
  },
];

function OverviewPage() {
  return (
    <div className="overview-page">

      {/* Welcome section */}

      <section className="welcome-section">

        <div>
          <p className="eyebrow">
            GOVERNANCE OVERVIEW
          </p>

          <h1>Good morning, Administrator.</h1>

          <p>
            Here is what's happening across your AI governance workspace.
          </p>
        </div>

        <button className="primary-button">
          <Activity size={17} />
          View Activity
        </button>

      </section>

      {/* Statistics */}

      <section className="statistics-grid">

        {statistics.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            description={stat.description}
            icon={stat.icon}
            color={stat.color}
          />
        ))}

      </section>

      {/* Main dashboard content */}

      <section className="dashboard-grid">

        <div className="content-card activity-card">

          <div className="section-header">

            <div>
              <h3>Recent Activity</h3>
              <p>Latest actions across your AI agents.</p>
            </div>

            <button className="text-button">
              View all <ArrowUpRight size={15} />
            </button>

          </div>

          <div className="activity-table-wrapper">

            <table className="activity-table">

              <thead>
                <tr>
                  <th>ACTION</th>
                  <th>AGENT</th>
                  <th>RISK</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>

                {activities.map((activity, index) => (
                  <tr key={index}>
                    <td>{activity.action}</td>
                    <td>{activity.agent}</td>

                    <td>
                      <span
                        className={`risk-badge ${activity.risk.toLowerCase()}`}
                      >
                        {activity.risk}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`activity-status ${activity.status.toLowerCase()}`}
                      >
                        {activity.status}
                      </span>
                    </td>
                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>

        <div className="content-card risk-card">

          <div className="section-header">
            <div>
              <h3>Risk Distribution</h3>
              <p>Illustrative assessment breakdown.</p>
            </div>
          </div>

          <div className="risk-item">
            <div>
              <span>Low Risk</span>
              <span>45%</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill low-fill"
                style={{ width: "45%" }} />
            </div>
          </div>

          <div className="risk-item">
            <div>
              <span>Medium Risk</span>
              <span>30%</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill medium-fill"
                style={{ width: "30%" }} />
            </div>
          </div>

          <div className="risk-item">
            <div>
              <span>High Risk</span>
              <span>18%</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill high-fill"
                style={{ width: "18%" }} />
            </div>
          </div>

          <div className="risk-item">
            <div>
              <span>Critical Risk</span>
              <span>7%</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill critical-fill"
                style={{ width: "7%" }} />
            </div>
          </div>

        </div>

      </section>

      <p className="demo-notice">
        Demo dashboard · All displayed figures are sample data.
      </p>

    </div>
  );
}

export default OverviewPage;