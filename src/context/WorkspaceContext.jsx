
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import { roles } from "../data/navigation";

const WorkspaceContext = createContext(null);

export function WorkspaceProvider({ children }) {
  const [role, setRole] = useState(() => {
    const savedRole = localStorage.getItem("wyrd-role");

    return roles[savedRole] ? savedRole : "producer";
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("wyrd-theme") === "dark"
      ? "dark"
      : "light";
  });

  useEffect(() => {
    localStorage.setItem("wyrd-role", role);
  }, [role]);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      theme
    );

    localStorage.setItem("wyrd-theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((current) =>
      current === "light" ? "dark" : "light"
    );
  }

  return (
    <WorkspaceContext.Provider
      value={{
        role,
        setRole,
        user: roles[role],
        theme,
        toggleTheme,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);

  if (!context) {
    throw new Error(
      "useWorkspace must be used inside WorkspaceProvider"
    );
  }

  return context;
}
