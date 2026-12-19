
import { Navigate } from "react-router-dom";

import {
  useWorkspace,
} from "../../context/WorkspaceContext";

export default function RoleGuard({
  allowedRoles,
  children,
}) {
  const { role } = useWorkspace();

  if (!allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}
