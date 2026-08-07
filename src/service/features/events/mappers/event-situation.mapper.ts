import { EventSituation } from "../../../../@types";

const eventSituationsMap = new Map<string, EventSituation>([
  ["onsale", EventSituation.OnSale],
  ["offsale", EventSituation.OffSale],
  ["cancelled", EventSituation.Cancelled],
  ["postponed", EventSituation.Postponed],
  ["rescheduled", EventSituation.Rescheduled],
]);

export const mapEventSituation = (
  status?: string,
): EventSituation | undefined => {
  return eventSituationsMap.get(status ?? "");
};
