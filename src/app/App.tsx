import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";

import OverviewPage from "../pages/OverviewPage";
import PlaceholderPage from "../pages/PlaceholderPage";
import ProjectsPage from "../pages/ProjectsPage";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route element={<DashboardLayout />}>

          {/* Main dashboard */}
          <Route
            path="/"
            element={<OverviewPage />}
          />

          {/* Workspace */}
          <Route
            path="/projects"
            element={
              <ProjectsPage
              />
            }
          />

          <Route
            path="/agents"
            element={
              <PlaceholderPage
                title="AI Agents"
                description="Register, configure and monitor AI agents."
              />
            }
          />

          {/* Governance Modules */}
          <Route
            path="/interception"
            element={
              <PlaceholderPage
                title="Interception & Integrity"
                description="Monitor intercepted actions and payload integrity."
              />
            }
          />

          <Route
            path="/risk"
            element={
              <PlaceholderPage
                title="Risk Assessment"
                description="Review AI agent risk assessments."
              />
            }
          />

          <Route
            path="/policies"
            element={
              <PlaceholderPage
                title="Policy Management"
                description="Manage governance policies and evidence."
              />
            }
          />

          <Route
            path="/approvals"
            element={
              <PlaceholderPage
                title="Human Oversight"
                description="Review pending approvals and decisions."
              />
            }
          />

          <Route
            path="/mep"
            element={
              <PlaceholderPage
                title="MEP & Recovery"
                description="Review explanations and failure recovery recommendations."
              />
            }
          />

          <Route
            path="/audit"
            element={
              <PlaceholderPage
                title="Audit Logs"
                description="Review governance events and audit history."
              />
            }
          />

          <Route
            path="/settings"
            element={
              <PlaceholderPage
                title="Settings"
                description="Configure your governance workspace."
              />
            }
          />

          {/* Unknown URLs return to dashboard */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;