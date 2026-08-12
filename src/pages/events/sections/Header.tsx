import { PageContainer } from "@/shared/layout";

export function Header() {
  return (
    <PageContainer>
      <div className="flex flex-col gap-stack-sm py-layout-section-spacious">
        <span className="text-brand-primary text-caption-auxiliary font-bold uppercase">
          Explore a programação
        </span>
        <h2 className="text-foreground-primary text-heading-page font-bold">
          Encontre seu próximo evento
        </h2>
        <h3 className="text-brand-secondary text-body-primary">
          Pesquise por nome, escolha uma localização se quiser e refine os
          resultados com os mesmos filtros usados na página inicial.
        </h3>
      </div>
    </PageContainer>
  );
}
