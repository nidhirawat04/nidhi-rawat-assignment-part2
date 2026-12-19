
import { NavLink } from "react-router-dom";
import { X, ChevronDown } from "lucide-react";

import {
  navigation,
  resourceNavigation,
  roles,
} from "../../data/navigation";

import {
  useWorkspace,
} from "../../context/WorkspaceContext";

import Button from "../ui/Button";

export default function Sidebar({ isOpen, onClose }) {
  const { role, setRole, user } = useWorkspace();

  function renderLinks(items) {
    return items
      .filter((item) => item.roles.includes(role))
      .map((item) => {
        const Icon = item.icon;

        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            onClick={onClose}
            className={({ isActive }) =>
              `nav-link ${isActive ? "is-active" : ""}`
            }
          >
            <Icon size={17} aria-hidden="true" />
            <span>{item.label}</span>
          </NavLink>
        );
      });
  }

  return (
    <aside
      id="workspace-sidebar"
      className={`sidebar ${isOpen ? "is-open" : ""}`}
    >
      <div className="sidebar-header">
        <NavLink
          to="/"
          className="brand"
          onClick={onClose}
        >
          wyrd<span>.</span>
          <small>MEDIA LABS</small>
        </NavLink>

        <Button
          className="sidebar-close"
          aria-label="Close navigation"
          onClick={onClose}
        >
          <X size={18} />
        </Button>
      </div>

      <nav aria-label="Main navigation">
        <div className="nav-group">
          <p className="nav-label">Workspace</p>
          {renderLinks(navigation)}
        </div>

        <div className="nav-group">
          <p className="nav-label">Resources</p>
          {renderLinks(resourceNavigation)}
        </div>
      </nav>

      <div className="sidebar-footer">
        <div className="role-switcher">
          <label htmlFor="workspace-role">
            Viewing workspace as
          </label>

          <div className="role-select-wrapper">
            <select
              id="workspace-role"
              value={role}
              onChange={(event) => {
                setRole(event.target.value);
                onClose();
              }}
            >
              {Object.entries(roles).map(
                ([value, details]) => (
                  <option key={value} value={value}>
                    {details.label}
                  </option>
                )
              )}
            </select>

            <ChevronDown
              size={14}
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="sidebar-user">
          <div className="user-avatar">
            {user.initials}
          </div>

          <div className="user-details">
            <strong>{user.name}</strong>
            <span>{user.label}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
