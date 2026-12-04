
import { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";

import {
  fetchSellerOrders,
  fetchSellerOrderDetails,
  updateSellerOrderItemStatus,
} from "../../../store/action";

// Convert URL parameters into the format expected by the backend.
export const buildSellerOrderQuery = (searchParams) => {
  const requestedPage = Number(searchParams.get("page") ?? "1");

  // Frontend pages are 1-based; backend pageNumber is 0-based.
  const pageNumber =
    Number.isSafeInteger(requestedPage) && requestedPage >= 1
      ? requestedPage - 1
      : 0;

  const pageSize = searchParams.get("pageSize") || "10";
  const sortBy = searchParams.get("sortBy") || "orderDate";
  const sortOrder = searchParams.get("sortOrder") || "desc";

  const params = new URLSearchParams();

  params.set("pageNumber", String(pageNumber));
  params.set("pageSize", pageSize);
  params.set("sortBy", sortBy);
  params.set("sortOrder", sortOrder);

  return params.toString();
};

const useSellerOrders = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    sellerOrders = [],
    sellerOrdersPagination = {},
    sellerOrdersLoading,
    sellerOrdersError,
    sellerOrderStatusUpdating,
    sellerOrderDetails = [],
    sellerOrderDetailsLoading,
    sellerOrderDetailsError,
  } = useSelector((state) => state.order);

  const [showOrderDetails, setShowOrderDetails] = useState(false);

  const queryString = buildSellerOrderQuery(searchParams);

  // Fetch orders whenever pagination or sorting changes.
  useEffect(() => {
    dispatch(fetchSellerOrders(queryString));
  }, [dispatch, queryString]);

  // Refresh the current page.
  const refresh = useCallback(
    () => dispatch(fetchSellerOrders(queryString)),
    [dispatch, queryString],
  );

  // Pagination values.
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const pageSize = sellerOrdersPagination.pageSize || 10;
  const totalCount = sellerOrdersPagination.totalElements || 0;
  const totalPages = Math.max(
    1,
    sellerOrdersPagination.totalPages || 1,
  );

  const rangeStart =
    totalCount === 0 ? 0 : (page - 1) * pageSize + 1;

  const rangeEnd = Math.min(page * pageSize, totalCount);

  const pageNumbers = useMemo(() => {
    const windowSize = Math.min(totalPages, 5);

    const windowStart = Math.min(
      Math.max(1, page - Math.floor(windowSize / 2)),
      totalPages - windowSize + 1,
    );

    return Array.from(
      { length: windowSize },
      (_, index) => windowStart + index,
    );
  }, [page, totalPages]);

  // Change the page while preserving other URL parameters.
  const handlePageChange = useCallback(
    (nextPage) => {
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous);
        next.set("page", String(nextPage));
        return next;
      });
    },
    [setSearchParams],
  );

  // Open order details and fetch all seller-owned items for that order.
  const handleViewOrder = useCallback(
    async (orderId) => {
      setShowOrderDetails(true);
      await dispatch(fetchSellerOrderDetails(orderId));
    },
    [dispatch],
  );

  const handleCloseOrderDetails = useCallback(() => {
    setShowOrderDetails(false);
  }, []);

  // Update only the selected seller-owned order item.
  const handleStatusUpdate = useCallback(
    async (orderItemId, status) => {
      const result = await dispatch(
        updateSellerOrderItemStatus(orderItemId, status),
      );

      if (result?.success) {
        toast.success("Fulfillment status updated successfully");
      } else {
        toast.error(
          result?.message || "Unable to update fulfillment status",
        );
      }

      return result;
    },
    [dispatch],
  );

  return {
    // Orders data
    sellerOrders,
    sellerOrdersPagination,
    sellerOrdersLoading,
    sellerOrdersError,
    sellerOrderStatusUpdating,

    // Order details
    sellerOrderDetails,
    sellerOrderDetailsLoading,
    sellerOrderDetailsError,
    showOrderDetails,

    // Pagination
    page,
    pageSize,
    totalCount,
    totalPages,
    rangeStart,
    rangeEnd,
    pageNumbers,

    // Handlers
    refresh,
    handlePageChange,
    handleViewOrder,
    handleCloseOrderDetails,
    handleStatusUpdate,
  };
};

export default useSellerOrders;
