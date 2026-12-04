import React, { useState } from "react";
import { useSelector } from "react-redux";

import {
  FaRupeeSign,
  FaShoppingBag,
  FaChartLine,
  FaBoxOpen,
  FaSyncAlt,
} from "react-icons/fa";

import useSellerAnalytics from "../hooks/useSellerAnalytics";
import FeatureError from "../../admin/shared/FeatureError";
import SellerFulfillmentChart from "./component/SellerFulfillmentChart";
import SellerRevenueChart from "./component/SellerRevenueChart";

// Format values as Indian currency.
const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount || 0));

// Format large numbers.
const formatNumber = (value) =>
  new Intl.NumberFormat("en-IN").format(Number(value || 0));

const formatDisplayDate = (date) => {
  if (!date) return "";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function SellerAnalytics() {
  const { sellerAnalytics, sellerAnalyticsLoading, sellerAnalyticsError } =
    useSelector((state) => state.seller);

  const {
    selectedRange,
    fromDate,
    toDate,
    changeRange,
    changeCustomDateRange,
    refresh,
  } = useSellerAnalytics();

  // Local values for the custom date form.
  const [customFromDate, setCustomFromDate] = useState("");
  const [customToDate, setCustomToDate] = useState("");
  const [dateError, setDateError] = useState("");

  const summary = sellerAnalytics?.summaryDTO;

  // Analytics KPI configuration.
  const statistics = [
    {
      title: "Total Revenue",
      value: formatCurrency(summary?.totalRevenue),
      description: "Revenue from your products",
      icon: FaRupeeSign,
      iconStyle: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Total Orders",
      value: formatNumber(summary?.totalOrders),
      description: "Orders containing your products",
      icon: FaShoppingBag,
      iconStyle: "bg-blue-50 text-blue-600",
    },
    {
      title: "Average Order Value",
      value: formatCurrency(summary?.averageOrderValue),
      description: "Average revenue per order",
      icon: FaChartLine,
      iconStyle: "bg-violet-50 text-violet-600",
    },
    {
      title: "Units Sold",
      value: formatNumber(summary?.unitsSold),
      description: "Total units sold",
      icon: FaBoxOpen,
      iconStyle: "bg-amber-50 text-amber-600",
    },
  ];

  // Apply custom date range.
  const handleApplyCustomRange = () => {
    setDateError("");

    if (!customFromDate || !customToDate) {
      setDateError("Please select both start and end dates.");
      return;
    }

    if (customFromDate > customToDate) {
      setDateError("Start date cannot be after end date.");
      return;
    }

    changeCustomDateRange(customFromDate, customToDate);
  };

  // Handle predefined date range selection.
  const handleRangeChange = (event) => {
    const range = event.target.value;

    setDateError("");
    changeRange(range);
  };

  return (
    <div className="space-y-8">
      {/* Page heading */}
      
{/* Analytics Header */}
<section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
  <div>
    <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
      Sales Analytics
    </h1>
    <p className="mt-1.5 text-sm text-slate-500">
      Monitor your revenue, orders and store performance.
    </p>
  </div>

  <button
    type="button"
    onClick={refresh}
    disabled={sellerAnalyticsLoading}
    title="Refresh analytics"
    className="inline-flex w-fit items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
  >
    <FaSyncAlt
      className={sellerAnalyticsLoading ? "animate-spin" : ""}
    />
    Refresh
  </button>
</section>

{/* Compact Analytics Toolbar */}
<section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

    {/* Reporting period information */}
    <div>
      <div className="flex items-center gap-2">
        <FaChartLine className="text-emerald-600" />
        <h2 className="text-sm font-semibold text-slate-800">
          Reporting Period
        </h2>
      </div>

      <p className="mt-1.5 text-xs text-slate-500">
        {selectedRange === "custom" && customFromDate && customToDate
          ? `${formatDisplayDate(customFromDate)} – ${formatDisplayDate(customToDate)}`
          : `${formatDisplayDate(fromDate)} – ${formatDisplayDate(toDate)}`}
      </p>
    </div>

    {/* Date range buttons */}
    <div className="flex flex-wrap items-center gap-1.5">
      {[
        { label: "7D", value: "7days" },
        { label: "30D", value: "30days" },
        { label: "90D", value: "90days" },
        { label: "YTD", value: "thisYear" },
        { label: "Custom", value: "custom" },
      ].map((range) => (
        <button
          key={range.value}
          type="button"
          onClick={() => {
            setDateError("");
            changeRange(range.value);
          }}
          className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
            selectedRange === range.value
              ? "bg-emerald-600 text-white shadow-sm"
              : "bg-slate-50 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
          }`}
        >
          {range.label}
        </button>
      ))}
    </div>
  </div>

  {/* Custom date range — visible only when Custom is selected */}
  {selectedRange === "custom" && (
    <div className="mt-4 border-t border-slate-100 pt-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] lg:items-end">

        <div>
          <label
            htmlFor="customFromDate"
            className="mb-1.5 block text-xs font-medium text-slate-600"
          >
            From Date
          </label>

          <input
            id="customFromDate"
            type="date"
            value={customFromDate}
            max={customToDate || toDate}
            onChange={(event) => setCustomFromDate(event.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          />
        </div>

        <div>
          <label
            htmlFor="customToDate"
            className="mb-1.5 block text-xs font-medium text-slate-600"
          >
            To Date
          </label>

          <input
            id="customToDate"
            type="date"
            value={customToDate}
            min={customFromDate || undefined}
            max={toDate}
            onChange={(event) => setCustomToDate(event.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
          />
        </div>

        <button
          type="button"
          onClick={handleApplyCustomRange}
          className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Apply
        </button>
      </div>

      {dateError && (
        <p className="mt-2 text-xs text-rose-600">
          {dateError}
        </p>
      )}
    </div>
  )}
</section>

      {/* API error */}
      {sellerAnalyticsError && (
        <FeatureError
          title="Unable to load sales analytics"
          message={String(sellerAnalyticsError)}
          onRetry={refresh}
          compact
        />
      )}

      {/* KPI cards */}
      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold text-slate-900">
            Performance Overview
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Your store performance for the selected period.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {statistics.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>

                    {sellerAnalyticsLoading && !sellerAnalytics ? (
                      <div className="mt-3 h-8 w-32 animate-pulse rounded-lg bg-slate-100" />
                    ) : (
                      <h3 className="mt-2 break-words text-2xl font-bold text-slate-900">
                        {stat.value}
                      </h3>
                    )}

                    <p className="mt-2 text-xs text-slate-400">
                      {stat.description}
                    </p>
                  </div>

                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stat.iconStyle}`}
                  >
                    <Icon className="text-xl" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Analytics Charts */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <SellerRevenueChart
          salesData={sellerAnalytics?.salesOverview || []}
          fromDate={fromDate}
          toDate={toDate}
          loading={sellerAnalyticsLoading}
        />

        <SellerFulfillmentChart
          fulfillmentStatuses={sellerAnalytics?.fulfillmentStatuses || []}
          loading={sellerAnalyticsLoading}
        />
      </section>

      {/* Top Selling Products */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-2 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Top Selling Products
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your best-performing products during this period.
            </p>
          </div>

          <span className="w-fit rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
            Top 10 Products
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4">Rank</th>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4 text-center">Units Sold</th>
                <th className="px-6 py-4 text-right">Revenue</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {(sellerAnalytics?.topProducts || []).map((product, index) => (
                <tr
                  key={product.productId}
                  className="transition hover:bg-slate-50"
                >
                  <td className="px-6 py-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-sm font-bold text-emerald-700">
                      {index + 1}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {product.productName}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Product ID: #{product.productId}
                      </p>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-center">
                    <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-700">
                      {formatNumber(product.unitsSold)}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right">
                    <span className="text-sm font-semibold text-slate-900">
                      {formatCurrency(product.revenue)}
                    </span>
                  </td>
                </tr>
              ))}

              {!sellerAnalyticsLoading &&
                (!sellerAnalytics?.topProducts ||
                  sellerAnalytics.topProducts.length === 0) && (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center">
                      <p className="text-sm font-medium text-slate-500">
                        No product sales found
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Your best-selling products will appear here.
                      </p>
                    </td>
                  </tr>
                )}

              {sellerAnalyticsLoading && !sellerAnalytics && (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center">
                    <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
                    <p className="mt-3 text-sm text-slate-500">
                      Loading product analytics...
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default SellerAnalytics;
