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
    <article>
      <div>
        <Icon />
      </div>
      <div>
        <span>{label}</span>
        <p>{value}</p>
      </div>
    </article>
  );
}
