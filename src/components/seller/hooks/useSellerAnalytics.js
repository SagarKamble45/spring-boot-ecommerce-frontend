
import { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import { fetchSellerAnalytics } from "../../../store/action";

// Format a Date as YYYY-MM-DD using local date values.
const formatLocalDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Calculate the dates for each predefined analytics range.
const getDateRange = (range) => {
  const today = new Date();
  const toDate = formatLocalDate(today);

  const startDate = new Date(today);
  startDate.setHours(0, 0, 0, 0);

  switch (range) {
    case "7days":
      startDate.setDate(startDate.getDate() - 6);
      break;

    case "30days":
      startDate.setDate(startDate.getDate() - 29);
      break;

    case "90days":
      startDate.setDate(startDate.getDate() - 89);
      break;

    case "thisYear":
      startDate.setMonth(0, 1);
      break;

    default:
      startDate.setDate(startDate.getDate() - 29);
  }

  return {
    fromDate: formatLocalDate(startDate),
    toDate,
  };
};

const useSellerAnalytics = () => {
  const dispatch = useDispatch();

  // Default analytics range: Last 30 days.
  const [selectedRange, setSelectedRange] = useState("30days");

  const [dateRange, setDateRange] = useState(() =>
    getDateRange("30days"),
  );

  // Fetch analytics whenever the date range changes.
  useEffect(() => {
    if (!dateRange.fromDate || !dateRange.toDate) return;

    dispatch(
      fetchSellerAnalytics(dateRange.fromDate, dateRange.toDate),
    );
  }, [dispatch, dateRange.fromDate, dateRange.toDate]);

  // Handle predefined date range selection.
  const changeRange = useCallback((range) => {
    setSelectedRange(range);

    if (range !== "custom") {
      setDateRange(getDateRange(range));
    }
  }, []);

  // Handle custom date selection.
  const changeCustomDateRange = useCallback((fromDate, toDate) => {
    setSelectedRange("custom");
    setDateRange({ fromDate, toDate });
  }, []);

  // Manually refresh the current analytics data.
  const refresh = useCallback(() => {
    if (!dateRange.fromDate || !dateRange.toDate) return;

    return dispatch(
      fetchSellerAnalytics(dateRange.fromDate, dateRange.toDate),
    );
  }, [dispatch, dateRange.fromDate, dateRange.toDate]);

  return {
    selectedRange,
    fromDate: dateRange.fromDate,
    toDate: dateRange.toDate,
    changeRange,
    changeCustomDateRange,
    refresh,
  };
};

export default useSellerAnalytics;
