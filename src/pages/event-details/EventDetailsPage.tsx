import { useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { ArrowLeft, CalendarX } from "lucide-react";
import { NavLink, useParams } from "react-router";
import { EventDetailsShimmer, getEventById } from "@/features/events";
import { FeedbackState } from "@/shared/components";
import { PageContainer } from "@/shared/layout";
import { EventLocation, EventOverview } from "./sections";

const STALE_TIME = 5 * 60 * 1000; // 5 minutos

export function EventDetailsPage() {
  const { eventId } = useParams<{ eventId: string }>();
  const {
    data: event,
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["event-details", eventId],
    queryFn: () => getEventById(eventId!),
    enabled: Boolean(eventId),
    staleTime: STALE_TIME,
  });

  if (isError) {
    const message =
      error instanceof AxiosError && error.response?.status === 404
        ? "O evento solicitado não foi encontrado."
        : "Não foi possível carregar o evento. Tente novamente.";

    return (
      <PageContainer>
        <FeedbackState
          icon={CalendarX}
          title="Não foi possível carregar o evento"
          description={message}
          role="alert"
        />
      </PageContainer>
    );
  }

  if (!eventId) {
    return (
      <PageContainer>
        <FeedbackState
          icon={CalendarX}
          title="Evento não encontrado"
          description="O endereço do evento é inválido."
          role="alert"
        />
      </PageContainer>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-inset-lg pb-layout-section-default">
      <PageContainer>
        <div className="flex flex-col gap-stack-md pt-layout-section-default">
          <NavLink
            to="/events"
            className="flex min-h-11 w-fit items-center gap-inline-xs text-body-secondary font-bold text-foreground-link hover:opacity-70"
          >
            <ArrowLeft size={18} />
            Voltar para eventos
          </NavLink>
        </div>
      </PageContainer>

      {isPending && (
        <PageContainer>
          <EventDetailsShimmer />
        </PageContainer>
      )}

      {!isPending && event && (
        <>
          <EventOverview event={event} />
          <EventLocation event={event} />
        </>
      )}
    </div>
  );
}
