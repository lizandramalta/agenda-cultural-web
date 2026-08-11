import type { LucideProps } from "lucide-react";

type EventInfoCard = {
  label: string;
  value: string;
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
};

export function EventInfoCard({ icon, label, value }: EventInfoCard) {
  const Icon = icon;

  return (
    <article className="flex gap-inset-sm bg-surface-card border-2 border-foreground-default rounded-card p-inset-md w-full h-fit">
      <div className="flex items-center justify-center bg-brand-primary-soft text-foreground-primary rounded-control w-11 h-11">
        <Icon className="text-brand-primary" />
      </div>
      <div className="flex flex-col gap-x-inline-2xs">
        <span className="text-caption-auxiliary text-foreground-secondary">
          {label}
        </span>
        <p className="text-body-primary text-foreground-primary font-semibold">
          {value}
        </p>
      </div>
    </article>
  );
}
