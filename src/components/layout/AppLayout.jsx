
import { useEffect, useState } from "react";

import {
  Outlet,
  useLocation,
} from "react-router-dom";

import { Menu, Moon, Sun } from "lucide-react";

import Sidebar from "./Sidebar";
import Button from "../ui/Button";

import {
  useWorkspace,
} from "../../context/WorkspaceContext";

import {
  navigation,
  resourceNavigation,
} from "../../data/navigation";

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { theme, toggleTheme } = useWorkspace();
  const location = useLocation();

  const currentPage = [
    ...navigation,
    ...resourceNavigation,
  ].find(
    (item) =>
      item.path === location.pathname ||
      (
        item.path !== "/" &&
        location.pathname.startsWith(item.path + "/")
      )
  );

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        setSidebarOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {sidebarOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main
        className="main"
        id="main-content"
        tabIndex={-1}
      >
        <header className="workspace-header">
          <div className="workspace-breadcrumb">
            <Button
              className="menu-toggle"
              aria-label="Open navigation"
              aria-expanded={sidebarOpen}
              aria-controls="workspace-sidebar"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={20} />
            </Button>

            <span>Workspace</span>
            <span className="breadcrumb-divider">/</span>
            <strong>
              {currentPage?.label || "Overview"}
            </strong>
          </div>

          <Button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              theme === "light"
                ? "Switch to dark mode"
                : "Switch to light mode"
            }
          >
            {theme === "light" ? (
              <Moon size={16} />
            ) : (
              <Sun size={16} />
            )}

            <span>
              {theme === "light"
                ? "Dark mode"
                : "Light mode"}
            </span>
          </Button>
        </header>

        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
