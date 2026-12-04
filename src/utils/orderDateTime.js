
const INDIA_TIME_ZONE = "Asia/Kolkata";

const isDateOnlyValue = (value) =>
  /^\d{4}-\d{2}-\d{2}$/.test(String(value));

/**
 * Converts a backend LocalDateTime string into a Date object.
 *
 * Backend LocalDateTime values without timezone information
 * are interpreted as India Standard Time (IST).
 */
function parseOrderDate(orderDate) {
  if (!orderDate) return null;

  if (orderDate instanceof Date) {
    return Number.isNaN(orderDate.getTime()) ? null : orderDate;
  }

  const value = String(orderDate).trim();

  if (!value) return null;

  const isDateOnly = isDateOnlyValue(value);

  const hasTimezone = /(?:Z|[+-]\d{2}:\d{2})$/i.test(value);

  const normalizedValue =
    !isDateOnly && !hasTimezone
      ? `${value}+05:30`
      : value;

  const parsedDate = new Date(normalizedValue);

  return Number.isNaN(parsedDate.getTime()) ? null : parsedDate;
}

/**
 * Checks whether the parsed date represents midnight in IST.
 */
function isMidnightInIndia(date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: INDIA_TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const timeParts = Object.fromEntries(
    parts.map(({ type, value }) => [type, value])
  );

  return (
    timeParts.hour === "00" &&
    timeParts.minute === "00" &&
    timeParts.second === "00"
  );
}

/**
 * Formats the order date.
 * Example: 29 Nov 2026
 */
export function formatOrderDate(orderDate) {
  const date = parseOrderDate(orderDate);

  if (!date) return "Date unavailable";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: INDIA_TIME_ZONE,
  }).format(date);
}

/**
 * Formats the order time.
 * Example: 08:53 pm
 */
export function formatOrderTime(orderDate) {
  const date = parseOrderDate(orderDate);

  if (!date) return "Time unavailable";

  // Legacy date-only values and midnight timestamps have
  // no recoverable original order time.
  if (
    isDateOnlyValue(orderDate) ||
    isMidnightInIndia(date)
  ) {
    return "Time unavailable";
  }

  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: INDIA_TIME_ZONE,
  }).format(date);
}

/**
 * Formats both date and time.
 * Example: 29 Nov 2026 · 08:53 pm
 */
export function formatOrderDateTime(orderDate) {
  const date = formatOrderDate(orderDate);
  const time = formatOrderTime(orderDate);

  if (date === "Date unavailable") return date;

  if (time === "Time unavailable") return date;

  return `${date} · ${time}`;
}
