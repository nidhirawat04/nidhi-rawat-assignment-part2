
import { clients } from "./clients";
import { projects } from "./projects";
import { finance } from "./finance";
import { hiring } from "./hiring";
import { sales } from "./sales";
import { meetings } from "./meetings";

export const moduleData = {
  projects,
  clients,
  finance,
  hiring,
  sales,
};

export const moduleLabels = {
  projects: "Projects",
  clients: "Clients",
  finance: "Finance",
  hiring: "Hiring",
  sales: "Sales",
};

export function getAllowedModules(role) {
  if (role === "editor") {
    return ["projects", "clients"];
  }

  return [
    "projects",
    "clients",
    "finance",
    "hiring",
    "sales",
  ];
}

export function getClient(clientId) {
  return clients.find(
    (client) => client.id === clientId
  );
}

export function getClientName(clientId) {
  return getClient(clientId)?.name || "Unknown client";
}

export function getModuleItems(module, role) {
  if (!getAllowedModules(role).includes(module)) {
    return [];
  }

  return moduleData[module] || [];
}

export function getAttentionItems(role) {
  return getAllowedModules(role)
    .flatMap((module) =>
      moduleData[module].map((item) => ({
        ...item,

        title:
          module === "clients"
            ? item.nextAction
            : item.title,

        clientId:
          module === "clients"
            ? item.id
            : item.clientId,

        module,
        moduleLabel: moduleLabels[module],
      }))
    )
    .filter(
      (item) =>
        item.status !== "done" &&
        item.responsibility
    );
}

export function getClientWorkspace(clientId, role) {
  const client = getClient(clientId);

  if (!client) {
    return null;
  }

  const allowedModules = getAllowedModules(role);

  return {
    client,

    projects: allowedModules.includes("projects")
      ? projects.filter(
          (item) => item.clientId === clientId
        )
      : [],

    finance: allowedModules.includes("finance")
      ? finance.filter(
          (item) => item.clientId === clientId
        )
      : [],

    hiring: allowedModules.includes("hiring")
      ? hiring.filter(
          (item) => item.clientId === clientId
        )
      : [],

    sales: allowedModules.includes("sales")
      ? sales.filter(
          (item) => item.clientId === clientId
        )
      : [],

    meetings: meetings.filter(
      (meeting) => meeting.clientId === clientId
    ),

    attentionItems: getAttentionItems(role).filter(
      (item) => item.clientId === clientId
    ),
  };
}

export function getWorkspaceSummary(role) {
  const items = getAttentionItems(role);

  return {
    total: items.length,

    waitingClient: items.filter(
      (item) =>
        item.responsibility === "waiting_client"
    ).length,

    waitingUs: items.filter(
      (item) =>
        item.responsibility === "waiting_us"
    ).length,

    overdue: items.filter(
      (item) => item.due === "Overdue"
    ).length,

    dueToday: items.filter(
      (item) => item.due === "Today"
    ).length,
  };
}

export function getUpcomingMeeting() {
  return [...meetings]
    .filter((meeting) => meeting.startsIn >= 0)
    .sort((a, b) => a.startsIn - b.startsIn)[0];
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
