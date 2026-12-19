
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import {
  WorkspaceProvider,
} from "./context/WorkspaceContext";

import AppLayout from "./components/layout/AppLayout";
import RoleGuard from "./components/layout/RoleGuard";

import Home from "./pages/Home";
import DesignSystem from "./pages/DesignSystem";
import ClientDetail from "./pages/ClientDetail";
import ModulePage from "./pages/ModulePage";

function App() {
  return (
    <WorkspaceProvider>
      <Routes>
        <Route element={<AppLayout />}>

          <Route index element={<Home />} />

          <Route
            path="projects"
            element={
              <ModulePage
                key="projects"
                module="projects"
              />
            }
          />

          <Route
            path="clients"
            element={
              <ModulePage
                key="clients"
                module="clients"
              />
            }
          />

          <Route
            path="clients/:clientId"
            element={<ClientDetail />}
          />
          
          <Route
            path="finance"
            element={
              <RoleGuard allowedRoles={["producer"]}>
                <ModulePage
                  key="finance"
                  module="finance"
                />
              </RoleGuard>
            }
          />

          <Route
            path="hiring"
            element={
              <RoleGuard allowedRoles={["producer"]}>
                <ModulePage
                  key="hiring"
                  module="hiring"
                />
              </RoleGuard>
            }
          />

          <Route
            path="sales"
            element={
              <RoleGuard allowedRoles={["producer"]}>
                <ModulePage
                  key="sales"
                  module="sales"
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
