
import React, { useMemo } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const STATUS_CONFIG = {
  PENDING: {
    label: "Pending",
    color: "#F59E0B",
  },
  PROCESSING: {
    label: "Processing",
    color: "#3B82F6",
  },
  SHIPPED: {
    label: "Shipped",
    color: "#8B5CF6",
  },
  DELIVERED: {
    label: "Delivered",
    color: "#10B981",
  },
  CANCELLED: {
    label: "Cancelled",
    color: "#EF4444",
  },
};

function SellerFulfillmentChart({
  fulfillmentStatuses = [],
  loading = false,
}) {
  // Normalize backend status values before displaying them.
  const chartData = useMemo(() => {
    return fulfillmentStatuses
      .map((item) => {
        const status = String(item.status || "").toUpperCase();
        const config = STATUS_CONFIG[status];

        if (!config) return null;

        return {
          status,
          name: config.label,
          value: Number(item.itemCount) || 0,
          color: config.color,
        };
      })
      .filter((item) => item && item.value > 0);
  }, [fulfillmentStatuses]);

  const totalItems = chartData.reduce(
    (total, item) => total + item.value,
    0
  );

  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;

    const item = payload[0].payload;

    return (
      <div className="rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-lg">
        <p className="text-sm font-semibold text-slate-900">
          {item.name}
        </p>

        <p className="mt-1 text-xs text-slate-500">
          {item.value} order item{item.value !== 1 ? "s" : ""}
        </p>
      </div>
    );
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5">
        <h2 className="text-lg font-semibold text-slate-900">
          Order Fulfillment
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Breakdown of your order items by fulfillment status.
        </p>
      </div>

      <div className="h-[320px] w-full">
        {loading && !fulfillmentStatuses.length ? (
          <div className="flex h-full items-center justify-center">
            <div className="h-48 w-48 animate-pulse rounded-full border-[28px] border-slate-100" />
          </div>
        ) : chartData.length === 0 ? (
          <div className="flex h-full items-center justify-center text-center">
            <div>
              <p className="text-sm font-medium text-slate-500">
                No fulfillment data available
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Order status information will appear here.
              </p>
            </div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="45%"
                innerRadius={65}
                outerRadius={105}
                paddingAngle={3}
                stroke="none"
              >
                {chartData.map((item) => (
                  <Cell
                    key={item.status}
                    fill={item.color}
                  />
                ))}
              </Pie>

              <Tooltip content={<CustomTooltip />} />

              <Legend
                verticalAlign="bottom"
                iconType="circle"
                formatter={(value) => (
                  <span className="text-xs text-slate-600">
                    {value}
                  </span>
                )}
              />

              <text
                x="50%"
                y="43%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-slate-900 text-2xl font-bold"
              >
                {totalItems}
              </text>

              <text
                x="50%"
                y="51%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-slate-400 text-xs"
              >
                Order Items
              </text>
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}

export default SellerFulfillmentChart;
