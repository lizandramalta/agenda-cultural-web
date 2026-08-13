import { PageContainer } from "@/shared/layout";

export function Banner() {
  return (
    <PageContainer>
      <div className="flex flex-col gap-inset-lg py-layout-section-default">
        <div className="flex flex-col gap-inset-xs rounded-card-featured bg-brand-gradient p-inset-lg md:p-layout-section-default">
          <p className="text-caption-auxiliary text-brand-on-primary font-bold uppercase">
            Não perca nada
          </p>
          <p className="text-heading-page text-brand-on-primary font-bold">
            Encontre novidades culturais da sua cidade.
          </p>
          <p className="text-body-primary text-brand-on-primary font-bold">
            Uma curadoria semanal com eventos, estreias e oportunidades.
          </p>
        </div>
      </div>
    </PageContainer>
  );
}
