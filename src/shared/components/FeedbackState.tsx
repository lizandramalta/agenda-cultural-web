import type { LucideIcon } from "lucide-react";
type FeedbackStateProps = {
  icon: LucideIcon;
  title: string;
  description?: string;
  role?: "status" | "alert";
};
export function FeedbackState({
  icon: Icon,
  title,
  description,
  role = "status",
}: FeedbackStateProps) {
  return (
    <div role={role}>
      <div>
        <Icon size={28} aria-hidden="true" />
      </div>
      <p>{title}</p>
      {description && <p>{description}</p>}
    </div>
  );
}
