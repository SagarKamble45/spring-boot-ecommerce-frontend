
import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import {
  FaBoxOpen,
  FaShoppingBag,
  FaChartLine,
  FaArrowRight,
  FaRupeeSign,
  FaClock,
  FaExclamationTriangle,
  FaTimesCircle,
  FaSyncAlt,
} from "react-icons/fa";

import useSellerDashboard from "../hooks/useSellerDashboard";




import FeatureError from "../../admin/shared/FeatureError";
import SellerSalesOverview from "./component/SellerSalesOverview";
import SellerRecentOrders from "./component/SellerRecentOrders";

const dashboardSections = [
  {
    title: "My Products",
    description: "Manage your product listings, pricing, and availability.",
    icon: FaBoxOpen,
    link: "/seller/products",
  },
  {
    title: "My Orders",
    description: "View and manage orders containing your products.",
    icon: FaShoppingBag,
    link: "/seller/orders",
  },
  {
    title: "Sales Analytics",
    description: "Track your sales performance and business growth.",
    icon: FaChartLine,
    link: "/seller/analytics",
  },
];

// Format Indian currency.
const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount || 0));

function SellerDashboard() {
  const { user } = useSelector((state) => state.auth);

  const {
    sellerDashboard,
    sellerDashboardLoading,
    sellerDashboardError,
  } = useSelector((state) => state.seller);

  const { refresh } = useSellerDashboard();

  // Dashboard statistic card configuration.
  const statistics = [
    {
      title: "Total Sales",
      value: formatCurrency(sellerDashboard?.totalSales),
      icon: FaRupeeSign,
      iconStyle: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Total Orders",
      value: sellerDashboard?.totalOrders ?? 0,
      icon: FaShoppingBag,
      iconStyle: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Products",
      value: sellerDashboard?.totalProducts ?? 0,
      icon: FaBoxOpen,
      iconStyle: "bg-violet-50 text-violet-600",
    },
    {
      title: "Pending Fulfillment",
      value: sellerDashboard?.pendingFulfillment ?? 0,
      icon: FaClock,
      iconStyle: "bg-amber-50 text-amber-600",
    },
    {
      title: "Low Stock Products",
      value: sellerDashboard?.lowStockProducts ?? 0,
      icon: FaExclamationTriangle,
      iconStyle: "bg-orange-50 text-orange-600",
    },
    {
      title: "Out of Stock",
      value: sellerDashboard?.outOfStockProducts ?? 0,
      icon: FaTimesCircle,
      iconStyle: "bg-rose-50 text-rose-600",
    },
  ];

  return (
    <div className="space-y-8">

      {/* Welcome section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 px-6 py-8 text-white shadow-lg sm:px-8 sm:py-10">
        <div className="relative z-10 max-w-2xl">
          <p className="text-sm font-medium text-emerald-100">
            SELLER WORKSPACE
          </p>

          <h1 className="mt-3 text-2xl font-bold sm:text-3xl">
            Welcome back, {user?.username || "Seller"}!
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-emerald-50 sm:text-base">
            Manage your store, keep track of your orders, and monitor your
            business performance from one place.
          </p>
        </div>

        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-28 right-24 h-64 w-64 rounded-full bg-white/5" />
      </section>

      {/* Dashboard statistics */}
      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Store Overview
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Monitor your store's performance at a glance.
            </p>
          </div>

          <button
            type="button"
            onClick={refresh}
            disabled={sellerDashboardLoading}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FaSyncAlt
              className={sellerDashboardLoading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* API error */}
        {sellerDashboardError && (
          <div className="mb-5">
            <FeatureError
              title="Unable to load dashboard statistics"
              message={String(sellerDashboardError)}
              onRetry={refresh}
              compact
            />
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {statistics.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>

                    {sellerDashboardLoading && !sellerDashboard ? (
                      <div className="mt-3 h-8 w-28 animate-pulse rounded-lg bg-slate-100" />
                    ) : (
                      <h3 className="mt-2 text-2xl font-bold text-slate-900">
                        {stat.value}
                      </h3>
                    )}
                  </div>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.iconStyle}`}
                  >
                    <Icon className="text-xl" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sales chart and recent orders */}
<div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
  <SellerSalesOverview
    salesData={sellerDashboard?.salesOverview || []}
    loading={sellerDashboardLoading}
  />

  <SellerRecentOrders
    orders={sellerDashboard?.recentOrders || []}
    loading={sellerDashboardLoading}
  />
</div>

      {/* Dashboard sections */}
      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold text-slate-900">
            Manage Your Store
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Everything you need to run your seller account.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {dashboardSections.map((section) => {
            const Icon = section.icon;

            return (
              <Link
                key={section.title}
                to={section.link}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                  <Icon className="text-xl" />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-slate-900">
                  {section.title}
                </h3>

                <p className="mt-2 min-h-10 text-sm leading-relaxed text-slate-500">
                  {section.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-emerald-600">
                  Open section
                  <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default SellerDashboard;
