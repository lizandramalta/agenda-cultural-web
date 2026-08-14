import { CalendarX } from "lucide-react";
import { NavLink } from "react-router";
import { FeedbackState } from "@/shared/components";
import { PageContainer } from "@/shared/layout";
export function NotFoundPage() {
  return (
    <PageContainer>
      <div>
        <FeedbackState
          icon={CalendarX}
          title="Página não encontrada"
          description="O endereço informado não existe."
          role="alert"
        />
        <NavLink to="/">Voltar para o início</NavLink>
      </div>
    </PageContainer>
  );
}
