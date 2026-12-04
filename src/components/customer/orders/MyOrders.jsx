import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useSearchParams } from "react-router-dom";
import { AlertCircle, PackageOpen, RotateCcw, ShoppingBag } from "lucide-react";

import { getMyOrders } from "../../../store/action";

import MyOrdersHeader from "./components/MyOrdersHeader";
import MyOrdersFilters from "./components/MyOrdersFilters";
import MyOrdersList from "./components/MyOrdersList";
import MyOrdersPagination from "./components/MyOrdersPagination";

const PAGE_SIZE = 10;

const VALID_STATUSES = ["ALL", "IN_PROGRESS", "DELIVERED", "CANCELLED"];

const VALID_SORTS = ["orderDate", "totalAmount", "orderId", "orderStatus"];

/**
 * Shimmer skeleton matching MyOrderCard layout to prevent layout shift
 */
function OrderCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
      {/* Top row: status pill + date */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-3">
          <div className="h-6 w-24 rounded-full bg-slate-200/80" />
          <div className="h-3.5 w-px bg-slate-200" />
          <div className="h-4 w-28 rounded-md bg-slate-100" />
        </div>
        <div className="h-4 w-12 rounded-md bg-slate-100" />
      </div>

      {/* Middle row: thumbnail + details */}
      <div className="mt-4 flex items-center gap-4">
        <div className="h-16 w-16 shrink-0 rounded-xl bg-slate-200/70 sm:h-18 sm:w-18" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-48 rounded-md bg-slate-200/80" />
          <div className="h-3.5 w-32 rounded-md bg-slate-100" />
          <div className="h-4 w-20 rounded-md bg-slate-200/80" />
        </div>
        <div className="h-8 w-8 rounded-full bg-slate-100" />
      </div>
    </div>
  );
}

function MyOrders() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    myOrders = [],
    myOrdersPagination = {},
    myOrdersLoading,
    myOrdersError,
  } = useSelector((state) => state.order);

  // Read filters from URL
  const requestedStatus = (searchParams.get("status") || "ALL").toUpperCase();
  const status = VALID_STATUSES.includes(requestedStatus)
    ? requestedStatus
    : "ALL";

  const fromDate = searchParams.get("fromDate") || "";
  const toDate = searchParams.get("toDate") || "";

  const requestedSortBy = searchParams.get("sortBy") || "orderDate";
  const sortBy = VALID_SORTS.includes(requestedSortBy)
    ? requestedSortBy
    : "orderDate";

  const sortOrder = searchParams.get("sortOrder") === "asc" ? "asc" : "desc";

  const currentPage = Math.max(0, Number(searchParams.get("pageNumber") || 0));

  const hasActiveFilters =
    status !== "ALL" || Boolean(fromDate) || Boolean(toDate);

  // Build backend query string
  const buildQueryString = useCallback(() => {
    const query = new URLSearchParams({
      status,
      pageNumber: String(currentPage),
      pageSize: String(PAGE_SIZE),
      sortBy,
      sortOrder,
    });

    if (fromDate) query.set("fromDate", fromDate);
    if (toDate) query.set("toDate", toDate);

    return query.toString();
  }, [status, currentPage, sortBy, sortOrder, fromDate, toDate]);

  // Fetch whenever filters or pagination change
  useEffect(() => {
    dispatch(getMyOrders(buildQueryString()));
  }, [dispatch, buildQueryString]);

  // Filter & pagination handlers
  const handleStatusChange = (nextStatus) => {
    const params = new URLSearchParams(searchParams);
    params.set("status", nextStatus);
    params.set("pageNumber", "0");
    setSearchParams(params);
  };

  const handleDateApply = (startDate, endDate) => {
    const params = new URLSearchParams(searchParams);

    if (startDate) params.set("fromDate", startDate);
    else params.delete("fromDate");

    if (endDate) params.set("toDate", endDate);
    else params.delete("toDate");

    params.set("pageNumber", "0");
    setSearchParams(params);
  };

  const handleSortChange = (nextSortBy, nextSortOrder) => {
    const params = new URLSearchParams(searchParams);
    params.set("sortBy", nextSortBy);
    params.set("sortOrder", nextSortOrder);
    params.set("pageNumber", "0");
    setSearchParams(params);
  };

  const handlePageChange = (pageNumber) => {
    const params = new URLSearchParams(searchParams);
    params.set("pageNumber", String(pageNumber));
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleResetFilters = () => {
    setSearchParams({
      status: "ALL",
      pageNumber: "0",
      sortBy: "orderDate",
      sortOrder: "desc",
    });
  };

  const handleRetry = () => {
    dispatch(getMyOrders(buildQueryString()));
  };

  const totalPages = myOrdersPagination.totalPages ?? 0;
  const totalOrders = myOrdersPagination.totalElements ?? 0;

  return (
    <main className="min-h-screen bg-slate-50/70 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Page Breadcrumb & Title */}
        <MyOrdersHeader totalOrders={totalOrders} />

        {/* Filter Pills & Sort Controls */}
        <MyOrdersFilters
          status={status}
          fromDate={fromDate}
          toDate={toDate}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onStatusChange={handleStatusChange}
          onDateApply={handleDateApply}
          onSortChange={handleSortChange}
        />

        {/* Loading State (Skeleton Cards) */}
        {myOrdersLoading && (
          <div className="space-y-3.5" aria-busy="true" aria-label="Loading orders">
            <div className="h-4 w-36 animate-pulse rounded-md bg-slate-200/70" />
            <OrderCardSkeleton />
            <OrderCardSkeleton />
            <OrderCardSkeleton />
          </div>
        )}

        {/* Error State */}
        {!myOrdersLoading && myOrdersError && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-rose-200 bg-white px-6 py-12 text-center shadow-xs">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
              <AlertCircle size={22} />
            </div>

            <h2 className="mt-3 text-base font-bold text-slate-900">
              Unable to load your orders
            </h2>

            <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-500">
              {String(myOrdersError)}
            </p>

            <button
              type="button"
              onClick={handleRetry}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700"
            >
              <RotateCcw size={14} />
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!myOrdersLoading && !myOrdersError && myOrders.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-14 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              {hasActiveFilters ? (
                <PackageOpen size={22} />
              ) : (
                <ShoppingBag size={22} />
              )}
            </div>

            <h2 className="mt-3 text-base font-bold text-slate-900">
              {hasActiveFilters ? "No matching orders" : "No orders placed yet"}
            </h2>

            <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-500">
              {hasActiveFilters
                ? "We couldn't find any orders matching your selected status or date range."
                : "Looks like you haven't placed an order yet. Explore our latest collection to get started."}
            </p>

            {hasActiveFilters ? (
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-600"
              >
                <RotateCcw size={13} />
                Reset all filters
              </button>
            ) : (
              <Link
                to="/products"
                className="mt-5 rounded-full bg-blue-600 px-6 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700"
              >
                Browse Products
              </Link>
            )}
          </div>
        )}

        {/* Orders List & Pagination */}
        {!myOrdersLoading && !myOrdersError && myOrders.length > 0 && (
          <div className="space-y-5">
            <MyOrdersList orders={myOrders} totalOrders={totalOrders} />

            <MyOrdersPagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </main>
  );
}

export default MyOrders;