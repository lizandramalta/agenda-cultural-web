import { nextSaturday } from "date-fns";
import { DateUtils } from "./date";

export type DatePreset = "today" | "tomorrow" | "weekend";

type DateRange = {
  startDate?: string;
  endDate?: string;
};

export function getDateRange(preset?: DatePreset): DateRange {
  if (!preset) return {};

  const today = DateUtils.getTodayDate();

  if (preset === "today") {
    return {
      startDate: today.toISOString(),
      endDate: DateUtils.getEndOfDay(today).toISOString(),
    };
  }

  if (preset === "tomorrow") {
    const tomorrow = DateUtils.getNextDate(today);

    return {
      startDate: tomorrow.toISOString(),
      endDate: DateUtils.getEndOfDay(tomorrow).toISOString(),
    };
  }

  const saturday = today.getDay() === 6 ? today : nextSaturday(today);
  const sunday = DateUtils.getNextDate(saturday);

  return {
    startDate: DateUtils.getStartOfDay(saturday).toISOString(),
    endDate: DateUtils.getEndOfDay(sunday).toISOString(),
  };
}

export function getDatePreset(
  startDate?: string,
  endDate?: string,
): DatePreset | undefined {
  if (!startDate || !endDate) return undefined;

  const start = new Date(startDate);
  const end = new Date(endDate);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return undefined;
  }

  const today = DateUtils.getTodayDate();
  const tomorrow = DateUtils.getNextDate(today);
  const saturday = today.getDay() === 6 ? today : nextSaturday(today);
  const sunday = DateUtils.getNextDate(saturday);

  if (isSameDay(start, today) && isSameDay(end, today)) return "today";
  if (isSameDay(start, tomorrow) && isSameDay(end, tomorrow)) {
    return "tomorrow";
  }
  if (isSameDay(start, saturday) && isSameDay(end, sunday)) return "weekend";

  return undefined;
}

function isSameDay(firstDate: Date, secondDate: Date) {
  return (
    firstDate.getFullYear() === secondDate.getFullYear() &&
    firstDate.getMonth() === secondDate.getMonth() &&
    firstDate.getDate() === secondDate.getDate()
  );
}
