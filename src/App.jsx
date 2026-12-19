
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "./pages/Home";

import {
  WorkspaceProvider,
} from "./context/WorkspaceContext";

import AppLayout from "./components/layout/AppLayout";
import RoleGuard from "./components/layout/RoleGuard";

import DesignSystem from "./pages/DesignSystem";
import PlaceholderPage from "./pages/PlaceholderPage";

function App() {
  return (
    <WorkspaceProvider>
      <Routes>
        <Route element={<AppLayout />}>

          <Route index element={<Home key="home" />} />

          <Route
            path="projects"
            element={
              <PlaceholderPage
                title="Projects"
                description="Track ongoing work, deadlines and deliverables."
              />
            }
          />

          <Route
            path="clients"
            element={
              <PlaceholderPage
                title="Clients"
                description="Manage client relationships and conversations."
              />
            }
          />

          <Route
            path="finance"
            element={
              <RoleGuard allowedRoles={["producer"]}>
                <PlaceholderPage
                  title="Finance"
                  description="Track invoices, payments and outstanding balances."
                />
              </RoleGuard>
            }
          />

          <Route
            path="hiring"
            element={
              <RoleGuard allowedRoles={["producer"]}>
                <PlaceholderPage
                  title="Hiring"
                  description="Manage open roles and recruitment."
                />
              </RoleGuard>
            }
          />

          <Route
            path="sales"
            element={
              <RoleGuard allowedRoles={["producer"]}>
                <PlaceholderPage
                  title="Sales"
                  description="Track opportunities, proposals and deals."
                />
              </RoleGuard>
            }
          />

          <Route
            path="design-system"
            element={<DesignSystem />}
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Route>
      </Routes>
    </WorkspaceProvider>
  );
}

export default App;
