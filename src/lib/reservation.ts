import { reservationConfig } from "@/data/reservation";

import type {
  ReservationPreferences,
  ReservationErrors,
  ReservationValidationResult,
} from "@/types/reservation";

export function getRestaurantDateTime(
  now: Date = new Date(),
) {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: reservationConfig.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  const parts = formatter.formatToParts(now);

  function getPart(type: Intl.DateTimeFormatPartTypes) {
    return parts.find((part) => part.type === type)?.value ?? "";
  }

  return {
    date: `${getPart("year")}-${getPart("month")}-${getPart("day")}`,
    time: `${getPart("hour")}:${getPart("minute")}`,
  };
}

export function isValidCalendarDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const parsed = new Date(`${value}T00:00:00.000Z`);

  return (
    Number.isFinite(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value
  );
}

export function addCalendarDays(
  date: string,
  days: number,
) {
  const parsed = new Date(`${date}T00:00:00.000Z`);

  parsed.setUTCDate(parsed.getUTCDate() + days);

  return parsed.toISOString().slice(0, 10);
}

function timeToMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number);

  return hours * 60 + minutes;
}

export function getReservationTimeOptions() {
  const start = timeToMinutes(reservationConfig.firstTime);
  const end = timeToMinutes(reservationConfig.lastTime);

  const options: string[] = [];

  for (
    let minutes = start;
    minutes <= end;
    minutes += reservationConfig.intervalMinutes
  ) {
    const hours = Math.floor(minutes / 60);
    const remainder = minutes % 60;

    options.push(
      `${String(hours).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`,
    );
  }

  return options;
}

export function formatReservationTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);

  const period = hours >= 12 ? "PM" : "AM";
  const displayHour = hours % 12 || 12;

  return `${displayHour}:${String(minutes).padStart(2, "0")} ${period}`;
}

export function formatReservationDate(date: string) {
  if (!isValidCalendarDate(date)) {
    return date;
  }

  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00.000Z`));
}

export function validateReservationPreferences(
  preferences: ReservationPreferences,
  now: Date = new Date(),
): ReservationValidationResult {
  const errors: ReservationErrors = {};

  const current = getRestaurantDateTime(now);

  const maximumDate = addCalendarDays(
    current.date,
    reservationConfig.maximumAdvanceDays,
  );

  if (!isValidCalendarDate(preferences.date)) {
    errors.date = "Please select a valid reservation date.";
  } else if (preferences.date < current.date) {
    errors.date = "Please choose today or a future date.";
  } else if (preferences.date > maximumDate) {
    errors.date = `Please choose a date within the next ${reservationConfig.maximumAdvanceDays} days.`;
  }

  if (!getReservationTimeOptions().includes(preferences.time)) {
    errors.time = "Please select a valid reservation time.";
  } else if (
    preferences.date === current.date &&
    preferences.time <= current.time
  ) {
    errors.time = "Please choose a time later than the current time in Harare.";
  }

  if (
    !Number.isInteger(preferences.guests) ||
    preferences.guests < reservationConfig.minimumGuests ||
    preferences.guests > reservationConfig.maximumGuests
  ) {
    errors.guests = `Please select between ${reservationConfig.minimumGuests} and ${reservationConfig.maximumGuests} guests.`;
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      errors,
    };
  }

  return {
    success: true,
    data: {
      date: preferences.date,
      time: preferences.time,
      guests: preferences.guests,
    },
  };
}