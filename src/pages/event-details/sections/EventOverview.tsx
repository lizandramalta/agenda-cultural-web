import { Calendar, ExternalLink, Info, TimerIcon } from "lucide-react";
import type { EventData } from "@/features/events";
import { EventBanner, EventInfoCard } from "@/features/events";
import { PageContainer } from "@/shared/layout";
import { DateUtils, TimeUtils } from "@/shared/lib";

type Props = {
  event: EventData;
};

const getDisplayDate = (value?: string) =>
  value?.trim() ? DateUtils.formatDateToDisplay(value) : "Não informado";

const getDisplayTime = (startTime?: string, endTime?: string) => {
  const times = [startTime, endTime]
    .filter((time): time is string => Boolean(time?.length))
    .map(TimeUtils.formatTimeToDisplay);

  return times.length > 0 ? times.join(" - ") : "Não informado";
};

const getDisplayText = (value?: string) => value?.trim() || "Não informado";

export function EventOverview({ event }: Props) {
  return (
    <PageContainer>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-inset-md">
        <EventBanner event={event} />

        <div className="flex h-full flex-col justify-center gap-inset-xl">
          <h1 className="text-foreground-primary font-bold text-heading-section">
            {event.name}
          </h1>

          <div className="grid grid-cols-1 content-start gap-inset-sm">
            <EventInfoCard
              icon={Calendar}
              label="Data"
              value={getDisplayDate(event.startDate)}
            />

            <EventInfoCard
              icon={TimerIcon}
              label="Horário"
              value={getDisplayTime(event.startTime, event.endTime)}
            />

            <EventInfoCard
              icon={Info}
              label="Situação"
              value={getDisplayText(event.situation)}
            />
          </div>

          {event.link && event.link.length > 0 ? (
            <a
              href={event.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 w-full items-center justify-center gap-inline-xs rounded-control bg-brand-primary-hover px-inset-md py-inset-sm text-body-secondary font-bold text-brand-on-primary transition-colors hover:bg-brand-primary-pressed sm:w-fit"
            >
              Ver página oficial do evento
              <ExternalLink size={16} />
            </a>
          ) : (
            <p className="text-caption-auxiliary text-foreground-secondary">
              Página oficial não informada.
            </p>
          )}
        </div>
      </div>
    </PageContainer>
  );
}
