
import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const formatCurrency = (value) => {
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
  if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(1)}K`;
  return `₹${Math.round(value)}`;
};

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

function SellerRevenueChart({
  salesData = [],
  fromDate,
  toDate,
  loading = false,
}) {
  // Fill missing dates with zero revenue to create a continuous chart.
  const chartData = useMemo(() => {
    if (!fromDate || !toDate) return [];

    const salesByDate = new Map(
      salesData.map((item) => [
        item.day,
        Number(item.sales) || 0,
      ])
    );

    const start = new Date(`${fromDate}T00:00:00`);
    const end = new Date(`${toDate}T00:00:00`);

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime()) ||
      start > end
    ) {
      return [];
    }

    const result = [];

    for (
      const date = new Date(start);
      date <= end;
      date.setDate(date.getDate() + 1)
    ) {
      const dateKey = formatDate(date);

      result.push({
        date: dateKey,
        day: date.toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
        }),
        fullDate: date.toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        sales: Math.round((salesByDate.get(dateKey) || 0) * 100) / 100,
      });
    }

    return result;
  }, [salesData, fromDate, toDate]);

  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;

    const item = payload[0].payload;

    return (
      <div className="rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-lg">
        <p className="mb-1 text-xs text-slate-400">
          {item.fullDate}
        </p>

        <p className="text-base font-semibold text-slate-900">
          {formatCurrency(item.sales)}
        </p>

        <p className="mt-1 text-xs text-slate-400">
          Revenue
        </p>
      </div>
    );
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Revenue Trend
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Daily revenue generated during the selected period.
        </p>
      </div>

      <div className="h-[320px] w-full">
        {loading && !salesData.length ? (
          <div className="flex h-full animate-pulse items-end gap-3 px-3 pb-8">
            {[35, 55, 42, 75, 50, 85, 65, 45, 70, 90].map(
              (height, index) => (
                <div
                  key={index}
                  className="flex-1 rounded-t-md bg-slate-100"
                  style={{ height: `${height}%` }}
                />
              )
            )}
          </div>
        ) : chartData.length === 0 ? (
          <div className="flex h-full items-center justify-center text-center">
            <div>
              <p className="text-sm font-medium text-slate-500">
                No revenue data available
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Revenue will appear here when your products are sold.
              </p>
            </div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 10, left: 5, bottom: 5 }}
            >
              <defs>
                <linearGradient
                  id="sellerAnalyticsRevenueGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#059669"
                    stopOpacity={0.2}
                  />
                  <stop
                    offset="100%"
                    stopColor="#059669"
                    stopOpacity={0.02}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                stroke="#eef2f7"
                strokeDasharray="4 4"
                vertical={false}
              />

              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "#94a3b8" }}
                minTickGap={25}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "#94a3b8" }}
                tickFormatter={formatCurrency}
                width={65}
              />

              <Tooltip content={<CustomTooltip />} />

              <Area
                type="monotone"
                dataKey="sales"
                stroke="#059669"
                strokeWidth={2.5}
                fill="url(#sellerAnalyticsRevenueGradient)"
                activeDot={{
                  r: 6,
                  fill: "#059669",
                  stroke: "#fff",
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      {loading && salesData.length > 0 && (
        <p className="mt-2 text-xs text-slate-400">
          Updating revenue data...
        </p>
      )}
    </section>
  );
}

export default SellerRevenueChart;
