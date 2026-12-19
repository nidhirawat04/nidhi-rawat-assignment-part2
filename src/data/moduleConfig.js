
import { formatCurrency } from "./workspace";

export const moduleConfig = {
  projects: {
    title: "Projects",
    description:
      "Manage deliverables, deadlines and ongoing creative work.",
    itemLabel: "Project",
    columns: [
      {
        label: "Owner",
        value: (item) => item.owner,
      },
      {
        label: "Progress",
        value: (item) => `${item.progress}%`,
      },
    ],
  },

  clients: {
    title: "Clients",
    description:
      "Manage client relationships, conversations and next actions.",
    itemLabel: "Client",
    columns: [
      {
        label: "Contact",
        value: (item) => item.contact,
      },
      {
        label: "Next action",
        value: (item) => item.nextAction,
      },
      {
        label: "Account manager",
        value: (item) => item.accountManager,
      },
    ],
  },

  finance: {
    title: "Finance",
    description:
      "Keep track of invoices, estimates and outstanding payments.",
    itemLabel: "Invoice / Estimate",
    columns: [
      {
        label: "Amount",
        value: (item) => formatCurrency(item.amount),
      },
      {
        label: "Owner",
        value: (item) => item.owner,
      },
    ],
  },

  hiring: {
    title: "Hiring",
    description:
      "Manage recruitment and resource requirements across clients.",
    itemLabel: "Position",
    columns: [
      {
        label: "Type",
        value: (item) => item.employmentType,
      },
      {
        label: "Candidates",
        value: (item) => item.candidates,
      },
    ],
  },

  sales: {
    title: "Sales",
    description:
      "Track opportunities, proposals and client partnerships.",
    itemLabel: "Opportunity",
    columns: [
      {
        label: "Deal value",
        value: (item) => formatCurrency(item.value),
      },
      {
        label: "Stage",
        value: (item) => item.stage,
      },
    ],
  },
};
