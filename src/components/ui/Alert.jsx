
import {
  Info,
  AlertTriangle,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

const icons = {
  info: Info,
  warning: AlertTriangle,
  success: CheckCircle,
  error: AlertCircle,
};

export default function Alert({
  variant = "info",
  title,
  children,
}) {
  const Icon = icons[variant] || Info;

  return (
    <div
      className={`alert alert-${variant}`}
      role={variant === "error" ? "alert" : "status"}
    >
      <Icon size={18} aria-hidden="true" />

      <div>
        {title && <strong>{title}</strong>}
        {children && <div>{children}</div>}
      </div>
    </div>
  );
}
