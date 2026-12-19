
export default function Tabs({
  items,
  activeTab,
  onChange,
}) {
  return (
    <div className="quick-filters" aria-label="Filters">
      {items.map((item) => (
        <button
          type="button"
          key={item.value}
          className={`filter-tab ${
            activeTab === item.value ? "is-active" : ""
          }`}
          aria-pressed={activeTab === item.value}
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
