
import { KNOWN_STATUSES } from "./orderConstants";
import { formatOrderDateTime } from "../../../../utils/orderDateTime";

export const normalizeStatus = (status) => {
  const cleaned = (status ?? "")
    .replace(/\s*!+\s*$/, "")
    .replace(/_/g, " ")
    .trim();

  const known = KNOWN_STATUSES.find(
    (item) => item.toLowerCase() === cleaned.toLowerCase()
  );

  return known ?? cleaned;
};

export const formatDate = (value) => {
  if (!value) return "—";

  return formatOrderDateTime(value);
};

export const formatAmount = (amount) =>
  "₹" +
  Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
