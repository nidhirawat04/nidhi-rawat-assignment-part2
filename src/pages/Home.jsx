
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  CalendarClock,
  ArrowRight,
  Clock,
  AlertCircle,
  Users,
  ListTodo,
} from "lucide-react";

import {
  useWorkspace,
} from "../context/WorkspaceContext";

import {
  getAttentionItems,
  getWorkspaceSummary,
  getUpcomingMeeting,
  getClient,
  getClientName,
  getAllowedModules,
  moduleLabels,
} from "../data/workspace";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import StatusTag from "../components/ui/StatusTag";
import TableRow from "../components/ui/TableRow";
import Tabs from "../components/ui/Tabs";
import EmptyState from "../components/ui/EmptyState";

const priorityOrder = {
  high: 0,
  medium: 1,
  low: 2,
};

const dueOrder = {
  Overdue: 0,
  Today: 1,
  Tomorrow: 2,
};

export default function Home() {
  const { role, user } = useWorkspace();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [moduleFilter, setModuleFilter] = useState("all");
  const [dueFilter, setDueFilter] = useState("all");

  const items = getAttentionItems(role);
  const summary = getWorkspaceSummary(role);
  const meeting = getUpcomingMeeting();

  const meetingClient = meeting
    ? getClient(meeting.clientId)
    : null;

  const allowedModules = getAllowedModules(role);

  const filteredItems = items
    .filter((item) => {
      const query = search.trim().toLowerCase();

      const matchesSearch = [
        item.title,
        item.moduleLabel,
        getClientName(item.clientId),
        item.owner,
        item.accountManager,
      ]
        .filter(Boolean)
        .some((value) =>
          value.toLowerCase().includes(query)
        );

      const matchesTab =
        activeTab === "all" ||
        item.responsibility === activeTab;

      const matchesModule =
        moduleFilter === "all" ||
        !allowedModules.includes(moduleFilter) ||
        item.module === moduleFilter;

      const matchesDue =
        dueFilter === "all" ||
        item.due === dueFilter;

      return (
        matchesSearch &&
        matchesTab &&
        matchesModule &&
        matchesDue
      );
    })
    .sort((a, b) => {
      const dueDifference =
        (dueOrder[a.due] ?? 99) -
        (dueOrder[b.due] ?? 99);

      if (dueDifference !== 0) {
        return dueDifference;
      }

      return (
        (priorityOrder[a.priority] ?? 99) -
        (priorityOrder[b.priority] ?? 99)
      );
    });

  const summaryCards = [
    {
      label: "Waiting on client",
      count: summary.waitingClient,
      description: "Awaiting feedback or approval",
      colour: "review",
      icon: Users,
      tab: "waiting_client",
      due: "all",
    },
    {
      label: "Waiting on us",
      count: summary.waitingUs,
      description: "Our team needs to act",
      colour: "progress",
      icon: ListTodo,
      tab: "waiting_us",
      due: "all",
    },
    {
      label: "Overdue",
      count: summary.overdue,
      description: "Past their deadline",
      colour: "overdue",
      icon: AlertCircle,
      tab: "all",
      due: "Overdue",
    },
    {
      label: "Due today",
      count: summary.dueToday,
      description: "Due before the day ends",
      colour: "blocked",
      icon: Clock,
      tab: "all",
      due: "Today",
    },
  ];

  function resetFilters() {
    setSearch("");
    setActiveTab("all");
    setModuleFilter("all");
    setDueFilter("all");
  }

  function applySummaryFilter(item) {
    setSearch("");
    setModuleFilter("all");
    setActiveTab(item.tab);
    setDueFilter(item.due);

    document
      .getElementById("attention-section")
      ?.scrollIntoView({ block: "start" });
  }

  return (
    <div className="home-page">

      {/* PAGE HEADER */}

      <header className="page-head home-heading">
        <div>
          <p className="eyebrow">
            Your workspace / Daily overview
          </p>

          <h1>Good to see you, {user.name.split(" ")[0]}.</h1>

          <p className="subtitle">
            Here's what needs your attention today.
          </p>
        </div>

        <div className="current-date">
          <CalendarClock size={16} />

          {new Intl.DateTimeFormat("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
          }).format(new Date())}
        </div>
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

              <span className="summary-description">
                {item.description}
              </span>

              <Button
                className="summary-link"
                onClick={() => applySummaryFilter(item)}
              >
                View items
                <ArrowRight size={13} />
              </Button>
            </Card>
          );
        })}
      </div>

      {/* UPCOMING CLIENT CALL */}

      {meeting && meetingClient && (
        <Card className="upcoming-call">
          <div className="call-top">
            <div className="call-icon">
              <CalendarClock size={24} />
            </div>

            <div className="call-info">
              <p className="eyebrow call-countdown">
                Next call · In {meeting.startsIn} minutes
              </p>

              <h2>{meetingClient.name}</h2>

              <p className="subtitle">
                {meeting.title} · {meeting.time}
                {" · "}
                {meeting.duration}
              </p>
            </div>

            <Button
              variant="primary"
              onClick={() =>
                navigate(`/clients/${meetingClient.id}`)
              }
            >
              Prepare for call
              <ArrowRight size={16} />
            </Button>
          </div>

          <div className="latest-message-preview">
            <p className="eyebrow">
              Last client message
            </p>

            <blockquote>
              “{meetingClient.latestMessage.text}”
            </blockquote>

            <span className="message-meta">
              {meetingClient.latestMessage.sender}
              {" · "}
              {meetingClient.latestMessage.time}
            </span>
          </div>
        </Card>
      )}

      {/* ATTENTION ITEMS */}

      <section id="attention-section">
        <Card className="attention-card">

          <div className="attention-heading">
            <div>
              <h2>Needs attention</h2>

              <p className="subtitle">
                Pending work across your accessible modules.
                Overdue items appear first.
              </p>
            </div>

            <span className="results-count">
              {filteredItems.length} of {items.length} items
            </span>
          </div>

          {/* SEARCH AND FILTERS */}

          <div className="attention-toolbar">
            <Input
              search
              aria-label="Search attention items"
              placeholder="Search work, clients or modules..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

            <select
              aria-label="Filter by module"
              value={
                allowedModules.includes(moduleFilter)
                  ? moduleFilter
                  : "all"
              }
              onChange={(event) =>
                setModuleFilter(event.target.value)
              }
            >
              <option value="all">All modules</option>

              {allowedModules.map((module) => (
                <option key={module} value={module}>
                  {moduleLabels[module]}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by deadline"
              value={dueFilter}
              onChange={(event) =>
                setDueFilter(event.target.value)
              }
            >
              <option value="all">All deadlines</option>
              <option value="Overdue">Overdue</option>
              <option value="Today">Due today</option>
              <option value="Tomorrow">Tomorrow</option>
            </select>

            <Button onClick={resetFilters}>
              Reset
            </Button>
          </div>

          {/* RESPONSIBILITY TABS */}

          <Tabs
            items={[
              {
                label: `All items (${items.length})`,
                value: "all",
              },
              {
                label: `Waiting on client (${summary.waitingClient})`,
                value: "waiting_client",
              },
              {
                label: `Waiting on us (${summary.waitingUs})`,
                value: "waiting_us",
              },
            ]}
            activeTab={activeTab}
            onChange={setActiveTab}
          />

          {/* ATTENTION TABLE */}

          {filteredItems.length > 0 ? (
            <div className="table-container">
              <table className="work-table attention-table">
                <thead>
                  <tr>
                    <th scope="col">Work item</th>
                    <th scope="col">Module</th>
                    <th scope="col">Responsibility</th>
                    <th scope="col">Priority</th>
                    <th scope="col">Due</th>
                    <th scope="col">Owner</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredItems.map((item) => (
                    <TableRow
                      key={`${item.module}-${item.id}`}
                      cells={[
                        {
                          label: "Work item",
                          content: (
                            <>
                              <button
                                className="job-title"
                                onClick={() =>
                                  navigate(
                                    `/clients/${item.clientId}`
                                  )
                                }
                              >
                                {item.title}
                              </button>

                              <span className="job-meta">
                                {getClientName(item.clientId)}
                              </span>
                            </>
                          ),
                        },
                        {
                          label: "Module",
                          content: (
                            <span className="module-tag">
                              {item.moduleLabel}
                            </span>
                          ),
                        },
                        {
                          label: "Responsibility",
                          content: (
                            <StatusTag
                              status={item.responsibility}
                            />
                          ),
                        },
                        {
                          label: "Priority",
                          content: (
                            <span
                              className={`priority ${item.priority}`}
                            >
                              {item.priority}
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
                        {
                          label: "Owner",
                          content:
                            item.owner ||
                            item.accountManager ||
                            "Unassigned",
                        },
                      ]}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState
              title="No matching items"
              description="Try changing your search or filters."
              actionLabel="Reset filters"
              onAction={resetFilters}
            />
          )}
        </Card>
      </section>

      <footer className="home-footer">
        Showing work from {allowedModules.length} of 5 modules
        {" · "}
        Viewing as {user.label}
      </footer>
    </div>
  );
}
