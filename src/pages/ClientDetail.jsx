
import { useState } from "react";
import {
  useParams,
  useNavigate,
} from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  MessageSquare,
  FolderKanban,
  Wallet,
  UserRoundPlus,
  TrendingUp,
  Users,
  CheckCircle,
} from "lucide-react";

import {
  useWorkspace,
} from "../context/WorkspaceContext";

import {
  getClientWorkspace,
  getAllowedModules,
  formatCurrency,
} from "../data/workspace";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import StatusTag from "../components/ui/StatusTag";
import EmptyState from "../components/ui/EmptyState";
import Alert from "../components/ui/Alert";
import Tabs from "../components/ui/Tabs";

const sectionConfig = [
  {
    key: "projects",
    title: "Projects",
    icon: FolderKanban,
    details: (item) =>
      `${item.progress}% complete · ${item.owner}`,
  },
  {
    key: "finance",
    title: "Finance",
    icon: Wallet,
    details: (item) =>
      `${formatCurrency(item.amount)} · ${item.due}`,
  },
  {
    key: "hiring",
    title: "Hiring",
    icon: UserRoundPlus,
    details: (item) =>
      `${item.candidates} candidates · ${item.employmentType}`,
  },
  {
    key: "sales",
    title: "Sales",
    icon: TrendingUp,
    details: (item) =>
      `${formatCurrency(item.value)} · ${item.stage}`,
  },
];

function ClientModuleCard({ config, items }) {
  const navigate = useNavigate();
  const Icon = config.icon;

  return (
    <Card className="client-module-card">
      <div className="client-section-header">
        <div className="client-section-title">
          <Icon size={19} />
          <h2>{config.title}</h2>
          <span className="record-count">
            {items.length}
          </span>
        </div>

        <Button
          className="summary-link"
          onClick={() => navigate(`/${config.key}`)}
        >
          Open module
          <ArrowRight size={13} />
        </Button>
      </div>

      {items.length > 0 ? (
        <div className="client-records">
          {items.map((item) => (
            <div
              className="client-record"
              key={item.id}
            >
              <div className="client-record-heading">
                <strong>{item.title}</strong>

                <StatusTag status={item.status} />
              </div>

              <p className="client-record-description">
                {item.description}
              </p>

              <p className="client-record-meta">
                {config.details(item)}
              </p>

              {config.key === "projects" && (
                <progress
                  className="client-progress"
                  value={item.progress}
                  max="100"
                  aria-label={`${item.title} progress`}
                />
              )}

              <div className="client-record-footer">
                {item.responsibility ? (
                  <StatusTag
                    status={item.responsibility}
                  />
                ) : (
                  <span className="completed-text">
                    <CheckCircle size={14} />
                    No action needed
                  </span>
                )}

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
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No records"
          description={`No ${config.title.toLowerCase()} records for this client.`}
        />
      )}
    </Card>
  );
}

export default function ClientDetail() {
  const { clientId } = useParams();
  const { role } = useWorkspace();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("all");

  const workspace = getClientWorkspace(
    clientId,
    role
  );

  if (!workspace) {
    return (
      <Card>
        <EmptyState
          title="Client not found"
          description="This client does not exist."
          actionLabel="Back to clients"
          onAction={() => navigate("/clients")}
        />
      </Card>
    );
  }

  const {
    client,
    meetings,
    attentionItems,
  } = workspace;

  const allowedModules = getAllowedModules(role);

  const meeting = [...meetings]
    .filter((item) => item.startsIn >= 0)
    .sort((a, b) => a.startsIn - b.startsIn)[0];

  const waitingClient = attentionItems.filter(
    (item) =>
      item.responsibility === "waiting_client"
  );

  const waitingUs = attentionItems.filter(
    (item) =>
      item.responsibility === "waiting_us"
  );

  const filteredActions = attentionItems.filter(
    (item) =>
      activeTab === "all" ||
      item.responsibility === activeTab
  );

  // Editors only see agenda topics related
  // to Projects and Clients.
  const agenda = meeting
  ? meeting.agenda
      .filter((item) =>
        allowedModules.includes(item.module)
      )
      .map((item) => item.text)
  : [];

  return (
    <div className="client-detail-page">

      {/* BACK NAVIGATION */}

      <Button
        className="back-link"
        onClick={() => navigate("/clients")}
      >
        <ArrowLeft size={16} />
        Back to clients
      </Button>

      {/* CLIENT HEADER */}

      <header className="client-page-header">
        <div className="client-identity">
          <div className="client-avatar">
            {client.initials}
          </div>

          <div>
            <p className="eyebrow">
              Client workspace / Call preparation
            </p>

            <h1>{client.name}</h1>

            <p className="subtitle">
              {client.industry}
              {" · "}
              {client.contact}
            </p>
          </div>
        </div>

        <StatusTag status={client.status} />
      </header>

      {/* UPCOMING CALL */}

      {meeting && (
        <Alert
          variant={
            meeting.startsIn <= 15
              ? "warning"
              : "info"
          }
          title={
            meeting.startsIn <= 15
              ? `Your call starts in ${meeting.startsIn} minutes`
              : `Upcoming call at ${meeting.time}`
          }
        >
          {meeting.title}
          {" · "}
          {meeting.time}
          {" · "}
          {meeting.duration}
        </Alert>
      )}

      {/* LAST CLIENT MESSAGE */}

      <Card className="client-message-card">
        <div className="client-section-title">
          <MessageSquare size={19} />
          <h2>Last client message</h2>
        </div>

        <blockquote className="client-message">
          “{client.latestMessage.text}”
        </blockquote>

        <div className="client-message-footer">
          <div className="message-avatar">
            {client.latestMessage.sender
              .split(" ")
              .map((word) => word[0])
              .join("")}
          </div>

          <div>
            <strong>
              {client.latestMessage.sender}
            </strong>

            <span className="message-meta">
              {client.latestMessage.time}
            </span>
          </div>
        </div>
      </Card>

      {/* RESPONSIBILITY OVERVIEW */}

      <div className="client-summary-grid">
        <Card className="client-summary waiting-client-card">
          <div className="summary-top">
            <span className="summary-label">
              Waiting on client
            </span>

            <Users
              size={18}
              style={{ color: "var(--review)" }}
            />
          </div>

          <strong className="summary-count">
            {String(waitingClient.length).padStart(2, "0")}
          </strong>

          <p className="summary-description">
            Items requiring client feedback,
            approval or action.
          </p>

          <Button
            className="summary-link"
            onClick={() => {
              setActiveTab("waiting_client");

              document
                .getElementById("client-actions")
                ?.scrollIntoView({ block: "start" });
            }}
          >
            View pending items
            <ArrowRight size={14} />
          </Button>
        </Card>

        <Card className="client-summary waiting-us-card">
          <div className="summary-top">
            <span className="summary-label">
              Waiting on us
            </span>

            <CheckCircle
              size={18}
              style={{ color: "var(--progress)" }}
            />
          </div>

          <strong className="summary-count">
            {String(waitingUs.length).padStart(2, "0")}
          </strong>

          <p className="summary-description">
            Actions our team needs to complete.
          </p>

          <Button
            className="summary-link"
            onClick={() => {
              setActiveTab("waiting_us");

              document
                .getElementById("client-actions")
                ?.scrollIntoView({ block: "start" });
            }}
          >
            View pending items
            <ArrowRight size={14} />
          </Button>
        </Card>
      </div>

      {/* MEETING AND CLIENT INFORMATION */}

      <div className="client-overview-grid">

        <Card>
          <div className="client-section-title">
            <CalendarClock size={19} />
            <h2>Meeting agenda</h2>
          </div>

          {meeting ? (
            <>
              <div className="meeting-details">
                <strong>{meeting.title}</strong>

                <p>
                  {meeting.day} · {meeting.time}
                  {" · "}
                  {meeting.duration}
                </p>

                <p>
                  Attendees: {meeting.attendees.join(", ")}
                </p>
              </div>

              <ol className="agenda-list">
                {agenda.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ol>
            </>
          ) : (
            <EmptyState
              title="No upcoming meetings"
              description="There are no scheduled calls for this client."
            />
          )}
        </Card>

        <Card>
          <div className="client-section-title">
            <Users size={19} />
            <h2>Client information</h2>
          </div>

          <dl className="client-info-list">
            <div>
              <dt>Primary contact</dt>
              <dd>{client.contact}</dd>
            </div>

            <div>
              <dt>Email</dt>
              <dd>{client.email}</dd>
            </div>

            <div>
              <dt>Account manager</dt>
              <dd>{client.accountManager}</dd>
            </div>

            <div>
              <dt>Client since</dt>
              <dd>{client.since}</dd>
            </div>

            <div>
              <dt>Next action</dt>
              <dd>{client.nextAction}</dd>
            </div>

            <div>
              <dt>Responsibility</dt>
              <dd>
                <StatusTag
                  status={client.responsibility}
                />
              </dd>
            </div>
          </dl>
        </Card>
      </div>

      {/* CONSOLIDATED ACTION ITEMS */}

      <section id="client-actions">
        <Card className="client-actions-card">
          <div className="client-section-title">
            <CheckCircle size={19} />
            <h2>Outstanding actions</h2>
          </div>

          <p className="subtitle">
            Everything that needs attention for this
            client across your accessible modules.
          </p>

          <Tabs
            items={[
              {
                label: `All (${attentionItems.length})`,
                value: "all",
              },
              {
                label: `Waiting on client (${waitingClient.length})`,
                value: "waiting_client",
              },
              {
                label: `Waiting on us (${waitingUs.length})`,
                value: "waiting_us",
              },
            ]}
            activeTab={activeTab}
            onChange={setActiveTab}
          />

          {filteredActions.length > 0 ? (
            <div className="client-action-list">
              {filteredActions.map((item) => (
                <div
                  className="client-action-row"
                  key={`${item.module}-${item.id}`}
                >
                  <div className="action-name">
                    <strong>{item.title}</strong>

                    <span className="job-meta">
                      {item.moduleLabel}
                      {" · "}
                      {item.owner ||
                        item.accountManager ||
                        "Unassigned"}
                    </span>
                  </div>

                  <StatusTag
                    status={item.responsibility}
                  />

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
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No outstanding actions"
              description="There are no items matching this filter."
              actionLabel="Show all"
              onAction={() => setActiveTab("all")}
            />
          )}
        </Card>
      </section>

      {/* CONNECTED MODULES */}

      <section className="connected-modules">
        <div className="connected-heading">
          <p className="eyebrow">
            Connected workspace
          </p>

          <h2>Everything about this client</h2>

          <p className="subtitle">
            Information from your accessible modules,
            brought together in one place.
          </p>
        </div>

        <div className="client-module-grid">
          {sectionConfig
            .filter((config) =>
              allowedModules.includes(config.key)
            )
            .map((config) => (
              <ClientModuleCard
                key={config.key}
                config={config}
                items={workspace[config.key]}
              />
            ))}
        </div>
      </section>

      <footer className="home-footer">
        Wyrd Media Labs · Client workspace
        {" · "}
        {allowedModules.length} connected modules
      </footer>
    </div>
  );
}
