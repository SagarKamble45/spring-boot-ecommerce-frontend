
import React, { useMemo, useState } from "react";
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

function SellerSalesOverview({ salesData = [], loading = false }) {
  const [period, setPeriod] = useState("30");

  // Fill missing dates with zero so the chart shows a continuous timeline.
  const formattedData = useMemo(() => {
    if (!salesData.length) return [];

    const salesByDate = new Map(
      salesData.map((item) => [
        item.day,
        Number(item.sales) || 0,
      ])
    );

    const latestDate = new Date(
      `${salesData.reduce(
        (latest, item) => (item.day > latest ? item.day : latest),
        salesData[0].day
      )}T00:00:00`
    );

    const days = Number(period);
    const result = [];

    for (let offset = days - 1; offset >= 0; offset--) {
      const date = new Date(latestDate);
      date.setDate(date.getDate() - offset);

      const dateKey = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
      ].join("-");

      result.push({
        day: date.toLocaleDateString("en-IN", {
          month: "short",
          day: "numeric",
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
  }, [salesData, period]);

  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;

    const item = payload[0].payload;

    return (
      <div className="rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-lg">
        <p className="mb-1 text-xs text-slate-400">{item.fullDate}</p>
        <p className="text-base font-semibold text-slate-900">
          {formatCurrency(item.sales)}
        </p>
        <p className="mt-1 text-xs text-slate-400">Sales</p>
      </div>
    );
  };

  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Sales Overview
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Your daily sales performance
          </p>
        </div>

        <select
          value={period}
          onChange={(event) => setPeriod(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
        >
          <option value="7">Last 7 Days</option>
          <option value="30">Last 30 Days</option>
        </select>
      </div>

      <div className="h-[300px] w-full">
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
        ) : formattedData.length === 0 ? (
          <div className="flex h-full items-center justify-center text-center">
            <div>
              <p className="text-sm font-medium text-slate-500">
                No sales data available
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Sales will appear here when your products are sold.
              </p>
            </div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={formattedData}
              margin={{ top: 10, right: 10, left: 5, bottom: 5 }}
            >
              <defs>
                <linearGradient
                  id="sellerSalesGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#059669" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#059669" stopOpacity={0.02} />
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
                minTickGap={20}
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
                fill="url(#sellerSalesGradient)"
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
          Updating sales data...
        </p>
      )}
    </section>
  );
}

export default SellerSalesOverview;
    