import { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  ArrowDownWideNarrow,
  Check,
  X,
} from "lucide-react";

const STATUS_OPTIONS = [
  { label: "All", value: "ALL" },
  { label: "In Progress", value: "IN_PROGRESS" },
  { label: "Delivered", value: "DELIVERED" },
  { label: "Cancelled", value: "CANCELLED" },
];

const SORT_OPTIONS = [
  { label: "Newest first", sortBy: "orderDate", sortOrder: "desc" },
  { label: "Oldest first", sortBy: "orderDate", sortOrder: "asc" },
  { label: "Highest amount", sortBy: "totalAmount", sortOrder: "desc" },
  { label: "Lowest amount", sortBy: "totalAmount", sortOrder: "asc" },
];

function MyOrdersFilters({
  status,
  fromDate,
  toDate,
  sortBy,
  sortOrder,
  onStatusChange,
  onDateApply,
  onSortChange,
}) {
  const [dateOpen, setDateOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [startDate, setStartDate] = useState(fromDate);
  const [endDate, setEndDate] = useState(toDate);

  const filterBarRef = useRef(null);

  useEffect(() => {
    setStartDate(fromDate);
    setEndDate(toDate);
  }, [fromDate, toDate]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterBarRef.current && !filterBarRef.current.contains(event.target)) {
        setDateOpen(false);
        setSortOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedSort =
    SORT_OPTIONS.find(
      (option) => option.sortBy === sortBy && option.sortOrder === sortOrder
    ) || SORT_OPTIONS[0];

  const hasActiveDate = Boolean(fromDate || toDate);

  const handleDateApply = () => {
    if (startDate && endDate && startDate > endDate) return;
    onDateApply(startDate, endDate);
    setDateOpen(false);
  };

  const handleDateClear = () => {
    setStartDate("");
    setEndDate("");
    onDateApply("", "");
    setDateOpen(false);
  };

  return (
    <section ref={filterBarRef}>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Status filter pills */}
        <div className="flex flex-wrap items-center gap-2">
          {STATUS_OPTIONS.map((option) => {
            const active = status === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onStatusChange(option.value)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-blue-600 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Date range & sort controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Date range dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setDateOpen((open) => !open);
                setSortOpen(false);
              }}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition ${
                hasActiveDate
                  ? "border-blue-200 bg-blue-50 text-blue-700"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <CalendarDays
                size={14}
                className={hasActiveDate ? "text-blue-600" : "text-slate-400"}
              />

              <span>
                {fromDate && toDate
                  ? `${fromDate} → ${toDate}`
                  : fromDate
                  ? `From ${fromDate}`
                  : toDate
                  ? `Until ${toDate}`
                  : "Select date range"}
              </span>

              <ChevronDown
                size={14}
                className={`transition-transform ${dateOpen ? "rotate-180" : ""}`}
              />
            </button>

            {dateOpen && (
              <div className="absolute left-0 top-11 z-30 w-[280px] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:left-auto sm:right-0">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-bold text-slate-900">
                    Order date range
                  </p>
                  <button
                    type="button"
                    onClick={() => setDateOpen(false)}
                    className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                  >
                    <X size={14} />
                  </button>
                </div>

                <label className="mb-1 block text-xs font-medium text-slate-500">
                  From date
                </label>
                <input
                  type="date"
                  value={startDate}
                  max={endDate || undefined}
                  onChange={(event) => setStartDate(event.target.value)}
                  className="mb-3 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/10"
                />

                <label className="mb-1 block text-xs font-medium text-slate-500">
                  To date
                </label>
                <input
                  type="date"
                  value={endDate}
                  min={startDate || undefined}
                  onChange={(event) => setEndDate(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/10"
                />

                {startDate && endDate && startDate > endDate && (
                  <p className="mt-2 text-xs font-medium text-rose-600">
                    From date cannot be after To date.
                  </p>
                )}

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={handleDateClear}
                    className="text-xs font-semibold text-slate-500 transition hover:text-slate-800"
                  >
                    Clear
                  </button>

                  <button
                    type="button"
                    onClick={handleDateApply}
                    disabled={Boolean(startDate && endDate && startDate > endDate)}
                    className="rounded-full bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sort dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setSortOpen((open) => !open);
                setDateOpen(false);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
            >
              <ArrowDownWideNarrow size={14} className="text-slate-400" />
              <span>{selectedSort.label}</span>
              <ChevronDown
                size={14}
                className={`transition-transform ${sortOpen ? "rotate-180" : ""}`}
              />
            </button>

            {sortOpen && (
              <div className="absolute right-0 top-11 z-30 w-48 overflow-hidden rounded-2xl border border-slate-200 bg-white py-1.5 shadow-xl">
                {SORT_OPTIONS.map((option) => {
                  const isSelected =
                    selectedSort.sortBy === option.sortBy &&
                    selectedSort.sortOrder === option.sortOrder;

                  return (
                    <button
                      key={`${option.sortBy}:${option.sortOrder}`}
                      type="button"
                      onClick={() => {
                        onSortChange(option.sortBy, option.sortOrder);
                        setSortOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-xs transition ${
                        isSelected
                          ? "bg-blue-50 font-semibold text-blue-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      <span>{option.label}</span>
                      {isSelected && <Check size={14} className="text-blue-600" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default MyOrdersFilters;