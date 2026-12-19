
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";

export default function PlaceholderPage({
  title,
  description,
}) {
  return (
    <>
      <header className="page-head">
        <p className="eyebrow">Wyrd Media Labs</p>
        <h1>{title}</h1>
        <p className="subtitle">{description}</p>
      </header>

      <Card>
        <EmptyState
          title={`${title} workspace`}
          description="This module is currently being set up."
        />
      </Card>
    </>
  );
}
