import { addDays } from "date-fns";

type DateInput = Date | string | number;

const eventDateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  timeZone: "UTC",
});

const formatDateToServer = (value: DateInput): string => {
  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new RangeError(`Invalid date: ${String(value)}`);
  }

  return date.toISOString().replace(/\.\d{3}Z$/, "Z");
};

const formatDateToDisplay = (value: DateInput): string => {
  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new RangeError(`Invalid date: ${String(value)}`);
  }

  const parts = eventDateFormatter.formatToParts(date);
  const day = parts.find((part) => part.type === "day")?.value;
  const month = parts
    .find((part) => part.type === "month")
    ?.value.replace(".", "")
    .toUpperCase();

  return `${day} ${month}`;
};

const getTodayDate = () => {
  return new Date();
};

const getNextDate = (date: Date) => {
  return addDays(date, 1);
};

const getStartOfDay = (date: Date) => {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
};

const getEndOfDay = (date: Date) => {
  const result = new Date(date);
  result.setHours(23, 59, 59, 0);
  return result;
};

export const DateUtils = {
  formatDateToDisplay,
  formatDateToServer,
  getTodayDate,
  getNextDate,
  getStartOfDay,
  getEndOfDay,
};
