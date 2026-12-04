import { useCallback, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

import MyOrderCard from "./MyOrderCard";
import OrderDetailsModal from "./OrderDetailsModal";

function MyOrdersList({ orders = [], totalOrders = 0 }) {
  const [selectedOrder, setSelectedOrder] = useState(null);

  const closeModal = useCallback(() => {
    setSelectedOrder(null);
  }, []);

  if (!orders.length) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-14 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <ShoppingBag size={22} />
        </div>
        <h3 className="mt-3 text-base font-bold text-slate-900">
          No orders found
        </h3>
        <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-500">
          We couldn't find any orders matching your current filters. Try clearing your filters or explore our latest collection.
        </p>
        <Link
          to="/products"
          className="mt-5 rounded-full bg-blue-600 px-6 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <>
      <section className="space-y-3.5">
        <div className="flex items-center justify-between">
          <p className="text-xs text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-900">
              {orders.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-900">{totalOrders}</span>{" "}
            orders
          </p>
        </div>

        <div className="space-y-3.5">
          {orders.map((order) => (
            <MyOrderCard
              key={order.orderId}
              order={order}
              onClick={() => setSelectedOrder(order)}
            />
          ))}
        </div>
      </section>

      {selectedOrder && (
        <OrderDetailsModal order={selectedOrder} onClose={closeModal} />
      )}
    </>
  );
}

export default MyOrdersList;