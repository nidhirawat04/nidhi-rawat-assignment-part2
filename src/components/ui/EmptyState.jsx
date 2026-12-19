
import { Inbox } from "lucide-react";
import Button from "./Button";

export default function EmptyState({
  title = "You're all caught up",
  description = "There are no items to display.",
  actionLabel,
  onAction,
}) {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <Inbox size={24} aria-hidden="true" />
      </div>

      <h3>{title}</h3>
      <p>{description}</p>

      {actionLabel && onAction && (
        <Button onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
