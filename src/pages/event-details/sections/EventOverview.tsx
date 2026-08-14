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
      <div>
        <EventBanner event={event} />

        <div>
          <h1>{event.name}</h1>

          <div>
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
            <a href={event.link} target="_blank" rel="noopener noreferrer">
              Ver página oficial do evento
              <ExternalLink size={16} />
            </a>
          ) : (
            <p>Página oficial não informada.</p>
          )}
        </div>
      </div>
    </PageContainer>
  );
}
