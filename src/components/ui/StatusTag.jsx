const statusLabels = {
  todo: "To do",
  in_progress: "In progress",
  client_review: "Client review",
  blocked: "Blocked",
  done: "Completed",
  overdue: "Overdue",
  waiting_client: "Waiting on client",
  waiting_us: "Waiting on us",
  active: "Active",
};

export default function StatusTag({ status }) {
  return (
    <span className={`status ${status}`}>
      {statusLabels[status] || status}
    </span>
  );
}