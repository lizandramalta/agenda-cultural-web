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
    <div
      className="flex min-h-64 flex-col items-center justify-center gap-stack-sm rounded-card border-2 border-foreground-default bg-surface-card p-inset-lg text-center"
      role={role}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary-soft text-icon-brand">
        <Icon size={28} aria-hidden="true" />
      </div>
      <p className="text-body-primary font-bold text-foreground-primary">
        {title}
      </p>
      {description && (
        <p className="max-w-[48rem] text-caption-auxiliary text-foreground-secondary">
          {description}
        </p>
      )}
    </div>
  );
}
