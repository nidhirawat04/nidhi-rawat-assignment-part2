
import { useState } from "react";

import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Card from "../components/ui/Card";
import StatusTag from "../components/ui/StatusTag";
import TableRow from "../components/ui/TableRow";
import Tabs from "../components/ui/Tabs";
import EmptyState from "../components/ui/EmptyState";
import Alert from "../components/ui/Alert";

const colours = [
  { name: "Page", token: "--page" },
  { name: "Surface", token: "--surface" },
  { name: "Sidebar", token: "--sidebar" },
  { name: "Border", token: "--rule" },
  { name: "Primary", token: "--primary" },
  { name: "Primary background", token: "--primary-bg" },
  { name: "Primary text", token: "--ink" },
  { name: "Secondary text", token: "--ink-soft" },
  { name: "Muted text", token: "--muted" },
  { name: "Overdue", token: "--overdue" },
  { name: "Blocked", token: "--blocked" },
  { name: "In progress", token: "--progress" },
  { name: "Client review", token: "--review" },
  { name: "Completed", token: "--done" },
];

const typography = [
  {
    name: "Display heading",
    token: "--text-display",
    size: "46px",
    font: "serif",
  },
  {
    name: "Detail heading",
    token: "--text-xl",
    size: "25px",
    font: "serif",
  },
  {
    name: "Section heading",
    token: "--text-lg",
    size: "18px",
    font: "sans",
  },
  {
    name: "Body text",
    token: "--text-base",
    size: "13px",
    font: "sans",
  },
  {
    name: "Supporting text",
    token: "--text-md",
    size: "12px",
    font: "sans",
  },
  {
    name: "Status label",
    token: "--text-sm",
    size: "11px",
    font: "sans",
  },
  {
    name: "Navigation label",
    token: "--text-xs",
    size: "10px",
    font: "sans",
  },
];

const spacing = [
  { token: "--space-1", size: 4 },
  { token: "--space-2", size: 8 },
  { token: "--space-3", size: 12 },
  { token: "--space-4", size: 16 },
  { token: "--space-5", size: 20 },
  { token: "--space-6", size: 24 },
  { token: "--space-8", size: 32 },
  { token: "--space-12", size: 48 },
];

const exampleItems = [
  {
    id: 1,
    title: "Homepage revisions",
    status: "waiting_us",
  },
  {
    id: 2,
    title: "Campaign approval",
    status: "waiting_client",
  },
  {
    id: 3,
    title: "Invoice payment",
    status: "waiting_client",
  },
];

export default function DesignSystem() {
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  const filteredItems = exampleItems.filter((item) => {
    const matchesTab =
      activeTab === "all" || item.status === activeTab;

    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesTab && matchesSearch;
  });

  return (
    <div className="design-system">
      <header className="page-head">
        <p className="eyebrow">Workspace / Resources</p>
        <h1>Design system</h1>
        <p className="subtitle">
          One visual language for every part of Wyrd.
        </p>
      </header>

      {/* FOUNDATIONS */}

      <section className="ds-section">
        <div className="ds-section-heading">
          <p className="eyebrow">01 — Foundations</p>
          <h2>Colours</h2>
          <p>
            Shared colour tokens for consistent surfaces,
            typography and meaningful statuses.
          </p>
        </div>

        <Card>
          <div className="colour-grid">
            {colours.map((colour) => (
              <div
                className="colour-item"
                key={colour.token}
              >
                <div
                  className="colour-swatch"
                  style={{
                    background: `var(${colour.token})`,
                  }}
                />

                <strong>{colour.name}</strong>
                <code>{colour.token}</code>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* TYPOGRAPHY */}

      <section className="ds-section">
        <div className="ds-section-heading">
          <p className="eyebrow">02 — Foundations</p>
          <h2>Typography</h2>
          <p>
            Newsreader for editorial headings.
            Inter for functional interface text.
          </p>
        </div>

        <Card>
          {typography.map((item) => (
            <div
              className="type-row"
              key={item.token}
            >
              <div className="type-meta">
                <strong>{item.name}</strong>
                <span>
                  {item.font === "serif"
                    ? "Newsreader"
                    : "Inter"}{" "}
                  · {item.size}
                </span>
                <code>{item.token}</code>
              </div>

              <div
                className="type-example"
                style={{
                  fontFamily: `var(--${item.font})`,
                  fontSize: `var(${item.token})`,
                  fontWeight:
                    item.font === "serif" ? 500 : 400,
                }}
              >
                Five apps. One home.
              </div>
            </div>
          ))}
        </Card>
      </section>

      {/* SPACING */}

      <section className="ds-section">
        <div className="ds-section-heading">
          <p className="eyebrow">03 — Foundations</p>
          <h2>Spacing</h2>
          <p>
            A shared 4px-based spacing scale for
            predictable layouts.
          </p>
        </div>

        <Card>
          <div className="spacing-grid">
            {spacing.map((item) => (
              <div
                className="spacing-item"
                key={item.token}
              >
                <div className="spacing-preview">
                  <div
                    className="spacing-block"
                    style={{
                      width: `var(${item.token})`,
                      height: `var(${item.token})`,
                    }}
                  />
                </div>

                <strong>{item.size}px</strong>
                <code>{item.token}</code>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* COMPONENTS */}

      <section className="ds-section">
        <div className="ds-section-heading">
          <p className="eyebrow">04 — Components</p>
          <h2>Component library</h2>
          <p>
            Eight reusable components shared across
            Projects, Clients, Finance, Hiring and Sales.
          </p>
        </div>

        <div className="component-grid">

          {/* 1. BUTTON */}

          <Card title="01. Button">
            <p className="component-description">
              Primary actions, secondary actions and
              disabled states.
            </p>

            <div className="component-preview">
              <Button
                variant="primary"
                onClick={() => setShowAlert(true)}
              >
                Primary action
              </Button>

              <Button onClick={() => setShowAlert(false)}>
                Secondary
              </Button>

              <Button disabled>Disabled</Button>
            </div>

            {showAlert && (
              <Alert variant="success">
                Primary action triggered successfully.
              </Alert>
            )}
          </Card>

          {/* 2. INPUT */}

          <Card title="02. Input">
            <p className="component-description">
              Consistent labels, search fields and focus
              states.
            </p>

            <div className="component-stack">
              <Input
                label="Client name"
                placeholder="Enter client name"
              />

              <Input
                label="Search example items"
                search
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search items..."
              />
            </div>
          </Card>

          {/* 3. STATUS TAG */}

          <Card title="03. Status tag">
            <p className="component-description">
              Explicit responsibility and work status
              without relying on colour alone.
            </p>

            <div className="component-preview">
              {[
                "waiting_client",
                "waiting_us",
                "todo",
                "in_progress",
                "client_review",
                "blocked",
                "overdue",
                "done",
              ].map((status) => (
                <StatusTag
                  key={status}
                  status={status}
                />
              ))}
            </div>
          </Card>

          {/* 4. CARD */}

          <Card title="04. Card">
            <p className="component-description">
              A shared container for summaries,
              information and related content.
            </p>

            <Card className="summary-card ds-example-card">
              <span className="summary-label">
                Waiting on client
              </span>

              <strong
                className="summary-count"
                style={{ color: "var(--review)" }}
              >
                03
              </strong>

              <span className="summary-description">
                Items awaiting client response
              </span>
            </Card>
          </Card>

          {/* 5. TABS */}

          <Card title="05. Tabs" className="ds-full-width">
            <p className="component-description">
              Switch between related views and filters.
              These tabs control the example table below.
            </p>

            <Tabs
              items={[
                {
                  label: "All items",
                  value: "all",
                },
                {
                  label: "Waiting on client",
                  value: "waiting_client",
                },
                {
                  label: "Waiting on us",
                  value: "waiting_us",
                },
              ]}
              activeTab={activeTab}
              onChange={setActiveTab}
            />
          </Card>

          {/* 6. TABLE ROW */}

          <Card
            title="06. Table row"
            className="ds-full-width"
          >
            <p className="component-description">
              Shared, responsive rows for structured
              information across all five modules.
            </p>

            {filteredItems.length > 0 ? (
              <div className="table-container">
                <table className="work-table">
                  <thead>
                    <tr>
                      <th scope="col">Item</th>
                      <th scope="col">Responsibility</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredItems.map((item) => (
                      <TableRow
                        key={item.id}
                        cells={[
                          {
                            label: "Item",
                            content: item.title,
                          },
                          {
                            label: "Responsibility",
                            content: (
                              <StatusTag
                                status={item.status}
                              />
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
                title="No matching items"
                description="Try another search or filter."
                actionLabel="Reset filters"
                onAction={() => {
                  setSearch("");
                  setActiveTab("all");
                }}
              />
            )}
          </Card>

          {/* 7. EMPTY STATE */}

          <Card title="07. Empty state">
            <p className="component-description">
              Helpful feedback when there is no content
              to display.
            </p>

            <EmptyState
              title="You're all caught up"
              description="No pending items require your attention."
            />
          </Card>

          {/* 8. ALERT */}

          <Card title="08. Alert">
            <p className="component-description">
              Contextual feedback for important
              information and actions.
            </p>

            <div className="component-stack">
              <Alert variant="info" title="Information">
                A new project has been assigned to you.
              </Alert>

              <Alert variant="warning" title="Upcoming call">
                Your client call starts in 10 minutes.
              </Alert>

              <Alert variant="success" title="Completed">
                Your changes have been saved.
              </Alert>

              <Alert variant="error" title="Error">
                Unable to load the requested information.
              </Alert>
            </div>
          </Card>

        </div>
      </section>

      <footer className="ds-footer">
        Wyrd Media Labs · Design system v1.0
      </footer>
    </div>
  );
}
