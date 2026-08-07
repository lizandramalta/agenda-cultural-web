import SiteIcon from "../../../assets/SiteIcon.png";

export function Title() {
  return (
    <div className="flex items-center gap-2">
      <img src={SiteIcon} />
      <h1 className="text-body-primary text-foreground-primary font-bold">
        Agenda <span className="text-brand-primary">Cultural</span>
      </h1>
    </div>
  );
}
