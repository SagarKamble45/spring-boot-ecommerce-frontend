
const initialState = {
  orderConfirmation: null,

  // Admin orders
  adminOrders: [],
  pagination: {},
  orderStats: {},
  recentOrders: [],

  // Customer - My Orders
  myOrders: [],
  myOrdersPagination: {},

  // Seller - My Orders
  sellerOrders: [],
  sellerOrdersPagination: {},
  sellerOrderDetails: [],

  // Admin orders loading/error
  ordersLoading: false,
  ordersError: null,

  // Customer orders loading/error
  myOrdersLoading: false,
  myOrdersError: null,

  // Seller orders loading/error
  sellerOrdersLoading: false,
  sellerOrdersError: null,

  // Seller order details loading/error
  sellerOrderDetailsLoading: false,
  sellerOrderDetailsError: null,

  // Seller status update
  sellerOrderStatusUpdating: null,
  sellerOrderStatusUpdateError: null,

  // Order statistics
  orderStatsLoading: false,
  orderStatsError: null,

  // Recent orders
  recentOrdersLoading: false,
  recentOrdersError: null,
};

export const orderReducer = (state = initialState, action) => {
  switch (action.type) {
    case "SET_ORDER_CONFIRMATION":
      return {
        ...state,
        orderConfirmation: action.payload,
      };

    // ----------------------------------
    // Admin - All Orders
    // ----------------------------------
    case "ORDERS_LOADING":
      return {
        ...state,
        ordersLoading: true,
        ordersError: null,
      };

    case "GET_ADMIN_ORDERS":
      return {
        ...state,
        adminOrders: action.payload,
        ordersLoading: false,
        ordersError: null,
        pagination: {
          pageNumber: action.pageNumber,
          pageSize: action.pageSize,
          totalElements: action.totalElements,
          totalPages: action.totalPages,
          lastPage: action.lastPage,
        },
      };

    case "ORDERS_ERROR":
      return {
        ...state,
        ordersLoading: false,
        ordersError: action.payload,
      };

    // ----------------------------------
    // Customer - My Orders
    // ----------------------------------
    case "MY_ORDERS_LOADING":
      return {
        ...state,
        myOrdersLoading: true,
        myOrdersError: null,
      };

    case "FETCH_MY_ORDERS":
      return {
        ...state,
        myOrders: action.payload,
        myOrdersLoading: false,
        myOrdersError: null,
        myOrdersPagination: {
          pageNumber: action.pageNumber,
          pageSize: action.pageSize,
          totalElements: action.totalElements,
          totalPages: action.totalPages,
          lastPage: action.lastPage,
        },
      };

    case "MY_ORDERS_ERROR":
      return {
        ...state,
        myOrdersLoading: false,
        myOrdersError: action.payload,
      };

    // ----------------------------------
    // Seller - My Orders
    // ----------------------------------
    case "SELLER_ORDERS_LOADING":
      return {
        ...state,
        sellerOrdersLoading: true,
        sellerOrdersError: null,
      };

    case "FETCH_SELLER_ORDERS":
      return {
        ...state,
        sellerOrders: action.payload,
        sellerOrdersLoading: false,
        sellerOrdersError: null,
        sellerOrdersPagination: {
          pageNumber: action.pageNumber ?? 0,
          pageSize: action.pageSize ?? 10,
          totalElements: action.totalElements ?? 0,
          totalPages: action.totalPages ?? 0,
          lastPage: action.lastPage ?? true,
        },
      };

    case "SELLER_ORDERS_ERROR":
      return {
        ...state,
        sellerOrdersLoading: false,
        sellerOrdersError: action.payload,
      };

    // ----------------------------------
    // Seller - Order Details
    // ----------------------------------
    case "SELLER_ORDER_DETAILS_LOADING":
      return {
        ...state,
        sellerOrderDetails: [],
        sellerOrderDetailsLoading: true,
        sellerOrderDetailsError: null,
      };

    case "FETCH_SELLER_ORDER_DETAILS":
      return {
        ...state,
        sellerOrderDetails: action.payload,
        sellerOrderDetailsLoading: false,
        sellerOrderDetailsError: null,
      };

    case "SELLER_ORDER_DETAILS_ERROR":
      return {
        ...state,
        sellerOrderDetailsLoading: false,
        sellerOrderDetailsError: action.payload,
      };

    // ----------------------------------
    // Seller - Fulfillment Status Update
    // ----------------------------------
    case "SELLER_ORDER_STATUS_UPDATING":
      return {
        ...state,
        sellerOrderStatusUpdating: action.payload,
        sellerOrderStatusUpdateError: null,
      };

    case "SELLER_ORDER_STATUS_UPDATED": {
      const updatedItem = action.payload;

      return {
        ...state,

        // Update the matching item in the order list.
        sellerOrders: state.sellerOrders.map((item) =>
          item.orderItemId === updatedItem.orderItemId
            ? updatedItem
            : item
        ),

        // Update the matching item in the currently opened order.
        sellerOrderDetails: state.sellerOrderDetails.map((item) =>
          item.orderItemId === updatedItem.orderItemId
            ? updatedItem
            : item
        ),

        sellerOrderStatusUpdating: null,
        sellerOrderStatusUpdateError: null,
      };
    }

    case "SELLER_ORDER_STATUS_UPDATE_ERROR":
      return {
        ...state,
        sellerOrderStatusUpdating: null,
        sellerOrderStatusUpdateError: action.payload,
      };

    // ----------------------------------
    // Order Statistics
    // ----------------------------------
    case "ORDER_STATS_LOADING":
      return {
        ...state,
        orderStatsLoading: true,
        orderStatsError: null,
      };

    case "FETCH_ORDER_STATS":
      return {
        ...state,
        orderStats: action.payload,
        orderStatsLoading: false,
        orderStatsError: null,
      };

    case "ORDER_STATS_ERROR":
      return {
        ...state,
        orderStatsLoading: false,
        orderStatsError: action.payload,
      };

    // ----------------------------------
    // Recent Orders
    // ----------------------------------
    case "RECENT_ORDERS_LOADING":
      return {
        ...state,
        recentOrdersLoading: true,
        recentOrdersError: null,
      };

    case "FETCH_RECENT_ORDERS":
      return {
        ...state,
        recentOrders: action.payload,
        recentOrdersLoading: false,
        recentOrdersError: null,
      };

    case "RECENT_ORDERS_ERROR":
      return {
        ...state,
        recentOrdersLoading: false,
        recentOrdersError: action.payload,
      };

    default:
      return state;
  }
};

export default orderReducer;
