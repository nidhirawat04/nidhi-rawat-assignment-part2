
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowRight,
  Layers,
  Users,
  ListTodo,
  CheckCircle,
} from "lucide-react";

import {
  useWorkspace,
} from "../context/WorkspaceContext";

import {
  getModuleItems,
  getClientName,
} from "../data/workspace";

import { moduleConfig } from "../data/moduleConfig";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import StatusTag from "../components/ui/StatusTag";
import TableRow from "../components/ui/TableRow";
import Tabs from "../components/ui/Tabs";
import EmptyState from "../components/ui/EmptyState";

export default function ModulePage({ module }) {
  const { role } = useWorkspace();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const config = moduleConfig[module];
  const items = getModuleItems(module, role);

  const isClients = module === "clients";

  const waitingClient = items.filter(
    (item) => item.responsibility === "waiting_client"
  ).length;

  const waitingUs = items.filter(
    (item) => item.responsibility === "waiting_us"
  ).length;

  const completed = items.filter(
    (item) => item.status === "done"
  ).length;

  const activeClients = items.filter(
    (item) => item.status === "active"
  ).length;

  const summaryCards = [
    {
      label: isClients ? "Total clients" : "Total items",
      count: items.length,
      icon: Layers,
      colour: "primary",
      filter: "all",
    },
    {
      label: "Waiting on client",
      count: waitingClient,
      icon: Users,
      colour: "review",
      filter: "waiting_client",
    },
    {
      label: "Waiting on us",
      count: waitingUs,
      icon: ListTodo,
      colour: "progress",
      filter: "waiting_us",
    },
    {
      label: isClients ? "Active clients" : "Completed",
      count: isClients ? activeClients : completed,
      icon: CheckCircle,
      colour: "done",
      filter: isClients ? "active" : "done",
    },
  ];

  const filteredItems = items.filter((item) => {
    const query = search.trim().toLowerCase();

    const searchableValues = [
      item.title,
      item.name,
      item.description,
      item.industry,
      item.contact,
      item.owner,
      item.accountManager,
      item.nextAction,
      item.clientId
        ? getClientName(item.clientId)
        : null,
      ...config.columns.map((column) =>
        column.value(item)
      ),
    ];

    const matchesSearch = searchableValues
      .filter((value) => value != null)
      .some((value) =>
        String(value).toLowerCase().includes(query)
      );

    const matchesTab =
      activeTab === "all" ||
      item.responsibility === activeTab ||
      item.status === activeTab;

    return matchesSearch && matchesTab;
  });

  function resetFilters() {
    setSearch("");
    setActiveTab("all");
  }

  function openClient(item) {
    const clientId = isClients
      ? item.id
      : item.clientId;

    navigate(`/clients/${clientId}`);
  }

  return (
    <div className="module-page">

      {/* PAGE HEADER */}

      <header className="page-head">
        <p className="eyebrow">
          Wyrd Media Labs / Workspace
        </p>

        <h1>{config.title}</h1>

        <p className="subtitle">
          {config.description}
        </p>
      </header>

      {/* SUMMARY CARDS */}

      <div className="summary-grid">
        {summaryCards.map((item) => {
          const Icon = item.icon;

          return (
            <Card
              key={item.label}
              className="summary-card home-summary-card"
            >
              <div
                className="summary-accent"
                style={{
                  background: `var(--${item.colour})`,
                }}
              />

              <div className="summary-top">
                <span className="summary-label">
                  {item.label}
                </span>

                <Icon
                  size={17}
                  style={{
                    color: `var(--${item.colour})`,
                  }}
                />
              </div>

              <strong
                className="summary-count"
                style={{
                  color: `var(--${item.colour})`,
                }}
              >
                {String(item.count).padStart(2, "0")}
              </strong>

              <Button
                className="summary-link"
                onClick={() => {
                  setSearch("");
                  setActiveTab(item.filter);
                }}
              >
                View items
                <ArrowRight size={13} />
              </Button>
            </Card>
          );
        })}
      </div>

      {/* MODULE RECORDS */}

      <Card className="attention-card">

        <div className="attention-heading">
          <div>
            <h2>All {config.title.toLowerCase()}</h2>

            <p className="subtitle">
              Track progress and see who needs to act next.
            </p>
          </div>

          <span className="results-count">
            {filteredItems.length} of {items.length} items
          </span>
        </div>

        {/* SEARCH */}

        <div className="attention-toolbar">
          <Input
            search
            aria-label={`Search ${config.title}`}
            placeholder={`Search ${config.title.toLowerCase()}...`}
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

          <Button onClick={resetFilters}>
            Reset filters
          </Button>
        </div>

        {/* RESPONSIBILITY FILTERS */}

        <Tabs
          items={[
            {
              label: `All (${items.length})`,
              value: "all",
            },
            {
              label: `Waiting on client (${waitingClient})`,
              value: "waiting_client",
            },
            {
              label: `Waiting on us (${waitingUs})`,
              value: "waiting_us",
            },
            {
              label: isClients
                ? `Active (${activeClients})`
                : `Completed (${completed})`,
              value: isClients ? "active" : "done",
            },
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        {/* TABLE */}

        {filteredItems.length > 0 ? (
          <div className="table-container">
            <table className="work-table module-table">
              <thead>
                <tr>
                  <th scope="col">
                    {config.itemLabel}
                  </th>

                  {!isClients && (
                    <th scope="col">Client</th>
                  )}

                  {config.columns.map((column) => (
                    <th
                      scope="col"
                      key={column.label}
                    >
                      {column.label}
                    </th>
                  ))}

                  <th scope="col">Status</th>
                  <th scope="col">Responsibility</th>
                  <th scope="col">Due</th>
                </tr>
              </thead>

              <tbody>
                {filteredItems.map((item) => (
                  <TableRow
                    key={item.id}
                    cells={[
                      {
                        label: config.itemLabel,
                        content: (
                          <>
                            <button
                              className="job-title"
                              onClick={() =>
                                openClient(item)
                              }
                            >
                              {isClients
                                ? item.name
                                : item.title}
                            </button>

                            <span className="job-meta">
                              {isClients
                                ? item.industry
                                : item.description}
                            </span>
                          </>
                        ),
                      },

                      ...(!isClients
                        ? [
                            {
                              label: "Client",
                              content: (
                                <button
                                  className="job-title"
                                  onClick={() =>
                                    openClient(item)
                                  }
                                >
                                  {getClientName(
                                    item.clientId
                                  )}
                                </button>
                              ),
                            },
                          ]
                        : []),

                      ...config.columns.map(
                        (column) => ({
                          label: column.label,

                          content:
                            column.label === "Progress" ? (
                              <div className="progress-cell">
                                <progress
                                  value={item.progress}
                                  max="100"
                                  aria-label={`${item.title} progress`}
                                />

                                <span>
                                  {item.progress}%
                                </span>
                              </div>
                            ) : (
                              column.value(item)
                            ),
                        })
                      ),

                      {
                        label: "Status",
                        content: (
                          <StatusTag
                            status={item.status}
                          />
                        ),
                      },

                      {
                        label: "Responsibility",
                        content: item.responsibility ? (
                          <StatusTag
                            status={item.responsibility}
                          />
                        ) : (
                          <span className="muted-text">
                            No action needed
                          </span>
                        ),
                      },

                      {
                        label: "Due",
                        content: (
                          <span
                            className={`due ${
                              item.due === "Overdue"
                                ? "is-overdue"
                                : item.due === "Today"
                                ? "is-today"
                                : ""
                            }`}
                          >
                            {item.due}
                          </span>
                        ),
                      },
                    ]}
                  />
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            title="No matching records"
            description="Try changing your search or responsibility filter."
            actionLabel="Reset filters"
            onAction={resetFilters}
          />
        )}
      </Card>

      <footer className="home-footer">
        Wyrd Media Labs · {config.title} workspace
      </footer>
    </div>
  );
}
