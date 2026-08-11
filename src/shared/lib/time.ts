const formatTimeToDisplay = (value: string): string => {
  const timeParts = /^(?:[01]\d|2[0-3]):[0-5]\d/.exec(value);

  if (!timeParts) {
    throw new RangeError(`Invalid time: ${value}`);
  }

  return timeParts[0];
};

export const TimeUtils = {
  formatTimeToDisplay,
};
