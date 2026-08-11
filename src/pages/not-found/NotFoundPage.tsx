import { CalendarX } from "lucide-react";
import { NavLink } from "react-router";
import { FeedbackState } from "@/shared/components";
import { PageContainer } from "@/shared/layout";

export function NotFoundPage() {
  return (
    <PageContainer>
      <div className="flex flex-col gap-stack-md py-layout-section-default">
        <FeedbackState
          icon={CalendarX}
          title="Página não encontrada"
          description="O endereço informado não existe."
          role="alert"
        />
        <NavLink
          to="/"
          className="self-center text-body-secondary font-bold text-foreground-link"
        >
          Voltar para o início
        </NavLink>
      </div>
    </PageContainer>
  );
}
