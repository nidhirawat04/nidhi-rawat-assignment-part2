
import { useId } from "react";
import { Search } from "lucide-react";

export default function Input({
  label,
  search = false,
  id,
  ...props
}) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className="input-field">
      {label && (
        <label htmlFor={inputId}>{label}</label>
      )}

      <div className={`input-wrapper ${search ? "has-icon" : ""}`}>
        {search && <Search size={16} aria-hidden="true" />}

        <input
          id={inputId}
          type={search ? "search" : "text"}
          {...props}
        />
      </div>
    </div>
  );
}
