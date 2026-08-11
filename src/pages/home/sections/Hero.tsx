import { PageContainer } from "@/shared/layout";

export function Hero() {
  return (
    <PageContainer>
      <div className="flex flex-col gap-stack-xl py-layout-section-spacious md:py-layout-section-hero">
        <div className="flex flex-col gap-stack-md">
          <p className="text-brand-primary text-caption-auxiliary font-bold uppercase">
            Sua cidade tem muito para viver
          </p>
          <h2 className="text-foreground-primary text-heading-page font-bold">
            Descubra experiências culturais que combinam com você.
          </h2>
          <p className="text-brand-secondary text-body-primary">
            Shows, exposições, cinema, teatro, feiras e oficinas reunidos em um
            só lugar.
          </p>
        </div>
      </div>
    </PageContainer>
  );
}
