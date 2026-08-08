import SiteIcon from "../../../assets/SiteIcon.png";

export function Title() {
  return (
    <div className="flex items-center gap-2">
      <img className="h-8 w-8" src={SiteIcon} alt="" />
      <h1 className="text-caption-auxiliary font-bold text-foreground-primary sm:text-body-primary">
        Agenda <span className="text-brand-primary">Cultural</span>
      </h1>
    </div>
  );
}
