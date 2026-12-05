import api from "../../api/api";

export const fetchProducts = (queryString) => async (dispatch) => {
  try {
    dispatch({ type: "IS_FETCHING" });
    const { data } = await api.get(`/public/products?${queryString}`);

    dispatch({
      type: "FETCH_PRODUCTS",
      payload: data.content,
      pageNumber: data.pageNumber,
      pageSize: data.pageSize,
      totalElements: data.totalElements,
      totalPages: data.totalPages,
      lastPage: data.lastPage,
    });
    dispatch({ type: "IS_SUCCESS" });
  } catch (error) {
    console.log(error);

    dispatch({
      type: "IS_ERROR",
      payload:
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.response?.data ||
        error?.message ||
        "Failed to fetch products",
    });
  }
};

export const fetchCategories =
  (queryOrPage = "pageNumber=0&pageSize=10", pageSize = 10) =>
  async (dispatch) => {
    try {
      dispatch({ type: "CATEGORY_LOADING" });

      const queryString =
        typeof queryOrPage === "string"
          ? queryOrPage
          : new URLSearchParams({
              pageNumber: String(queryOrPage),
              pageSize: String(pageSize),
            }).toString();

      const { data } = await api.get(`/public/categories?${queryString}`);

       // Storefront dropdown options.
      dispatch({
        type: "FETCH_CATEGORIES",
        payload: data.content || [],
        pageNumber: data.pageNumber,
        pageSize: data.pageSize,
        totalElements: data.totalElements,
        totalPages: data.totalPages,
        lastPage: data.lastPage,
      });

      // admin category list in sync
      dispatch({
        type: "FETCH_ADMIN_CATEGORIES",
        payload: response.data,
      });

      return data;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Failed to fetch categories";

      dispatch({
        type: "CATEGORY_ERROR",
        payload: message,
      });

      return null;
    }
  };

export const fetchCategoryDistribution = () => async (dispatch) => {
  dispatch({ type: "CATEGORY_DISTRIBUTION_LOADING" });

  try {
    const { data } = await api.get("/admin/categoryDistribution");

    dispatch({
      type: "FETCH_CATEGORY_DISTRIBUTION",
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: "CATEGORY_DISTRIBUTION_ERROR",
      payload:
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Failed to fetch category distribution",
    });
  }
};

const getCategoryErrorMessage = (error, fallback) =>
  error?.response?.data?.message ||
  error?.response?.data?.error ||
  (typeof error?.response?.data === "string" ? error.response.data : null) ||
  error?.message ||
  fallback;

// Create Category
export const createCategory = (categoryData, toast) => async (dispatch) => {
  dispatch({ type: "CATEGORY_LOADING" });

  try {
    const payload = {
      categoryName: categoryData.categoryName.trim(),
      categoryDescription: categoryData.categoryDescription?.trim() || "",
    };

    if (categoryData.categoryStatus) {
      payload.categoryStatus = categoryData.categoryStatus;
    }

    const { data } = await api.post("/public/categories", payload);

    toast?.success("Category created successfully");

    await dispatch(fetchCategories());

    return { ok: true, data };
  } catch (error) {
    const message = getCategoryErrorMessage(error, "Failed to create category");

    dispatch({
      type: "CATEGORY_ERROR",
      payload: message,
    });

    toast?.error(message);

    return { ok: false, error: message };
  }
};

export const fetchCategoryStats = () => async (dispatch) => {
  try {
    dispatch({ type: "CATEGORY_STATS_LOADING" });

    const response = await api.get("/admin/categoryStats");

    dispatch({
      type: "FETCH_CATEGORY_STATS",
      payload: response.data,
    });

    return response.data;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Failed to fetch category statistics";

    dispatch({
      type: "CATEGORY_STATS_ERROR",
      payload: message,
    });

    return null;
  }
};

// UPDATE CATEGORY
export const updateCategory =
  (categoryId, categoryData, toast) => async (dispatch) => {
    dispatch({ type: "CATEGORY_LOADING" });

    try {
      const payload = {};

      // Update name only when provided
      if (
        typeof categoryData.categoryName === "string" &&
        categoryData.categoryName.trim() !== ""
      ) {
        payload.categoryName = categoryData.categoryName.trim();
      }

      // Map the frontend description field to UpdateCategoryDTO
      if (Object.hasOwn(categoryData, "description")) {
        payload.categoryDescription = categoryData.description;
      } else if (Object.hasOwn(categoryData, "categoryDescription")) {
        payload.categoryDescription = categoryData.categoryDescription;
      }

      // Update status only when provided
      if (categoryData.categoryStatus != null) {
        payload.categoryStatus = categoryData.categoryStatus;
      }

      const { data } = await api.put(
        `/admin/categories/${categoryId}`,
        payload,
      );

      toast?.success("Category updated successfully");

      await dispatch(fetchCategories());

      return { ok: true, data };
    } catch (error) {
      const message = getCategoryErrorMessage(
        error,
        "Failed to update category",
      );

      dispatch({
        type: "CATEGORY_ERROR",
        payload: message,
      });

      toast?.error(message);

      return { ok: false, error: message };
    }
  };

// DELETE CATEGORY
export const deleteCategory = (categoryId, toast) => async (dispatch) => {
  dispatch({ type: "CATEGORY_LOADING" });

  try {
    const { data } = await api.delete(`/admin/categories/${categoryId}`);

    toast?.success("Category deleted successfully");

    await dispatch(fetchCategories());

    return { ok: true, data };
  } catch (error) {
    const message = getCategoryErrorMessage(error, "Failed to delete category");

    dispatch({
      type: "CATEGORY_ERROR",
      payload: message,
    });

    toast?.error(message);

    return { ok: false, error: message };
  }
};

const getCategoryError = (error) =>
  error?.response?.data?.message ||
  error?.response?.data?.error ||
  (typeof error?.response?.data === "string" ? error.response.data : null) ||
  error?.message ||
  "Something went wrong with categories";


export const addToCart =
  (data, qty = 1, toast) =>
  async (dispatch, getState) => {
    try {
      const existingProduct = getState().carts.cart.find(
        (item) => item.productId === data.productId
      );

      if (existingProduct) {
        // Increase quantity if the product is already in the cart.
        for (let i = 0; i < qty; i++) {
          await api.put(
            `/cart/products/${data.productId}/quantity/increase`
          );
        }
      } else {
        // Add a new product to the backend cart.
        await api.post(
          `/carts/products/${data.productId}/quantity/${qty}`
        );
      }

      // Fetch the updated cart and backend pricing.
      await dispatch(getUserCart());

      toast.success(`${data.productName} added to the cart`);

    } catch (error) {
      console.error("Add to cart error:", error);

      toast.error(
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        "Unable to add product to cart"
      );
    }
  };



export const increaseCartQuantity =
  (data, toast, currentQuantity, setCurrentQuantity) =>
  async (dispatch) => {
    try {
      // Ask the backend to increase the product quantity.
      await api.put(
        `/cart/products/${data.productId}/quantity/increase`
      );

      // Refresh the cart with the latest backend pricing.
      await dispatch(getUserCart());

      setCurrentQuantity(currentQuantity + 1);

    } catch (error) {
      console.error("Increase quantity error:", error);

      toast.error(
        error?.response?.data?.message ||
        "Unable to increase product quantity"
      );
    }
  };


export const decreaseCartQuantity =
  (data, newQuantity) => async (dispatch) => {
    try {
      // Ask the backend to decrease the product quantity by one.
      await api.put(
        `/cart/products/${data.productId}/quantity/delete`
      );

      // Refresh products and pricing from the backend.
      await dispatch(getUserCart());

    } catch (error) {
      console.error("Decrease quantity error:", error);

      toast.error(
        error?.response?.data?.message ||
        "Unable to decrease product quantity"
      );
    }
  };


export const removeFromCart =
  (data, toast) => async (dispatch, getState) => {
    try {
      const cartId = getState().carts.cartId;

      if (!cartId) {
        toast.error("Cart not found");
        return;
      }

      // Remove the product from the backend cart.
      await api.delete(
        `/carts/${cartId}/product/${data.productId}`
      );

      // Refresh the cart and order summary.
      await dispatch(getUserCart());

      toast.success(`${data.productName} removed from cart`);

    } catch (error) {
      console.error("Remove cart item error:", error);

      toast.error(
        error?.response?.data?.message ||
        "Unable to remove product from cart"
      );
    }
  };


export const authenticateSignInUser =
  (sendData, toast, reset, navigate, setLoader) => async (dispatch) => {
    try {
      setLoader(true);
      console.log(sendData);
      const { data } = await api.post("/auth/signin", sendData);
      dispatch({ type: "LOGIN_USER", payload: data });
      localStorage.setItem("auth", JSON.stringify(data));
      reset();
      toast.success("Login Success");
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message || "Internal Server Error");
    } finally {
      setLoader(false);
    }
  };

export const registerNewUser =
  (sendData, toast, reset, navigate, setLoader) => async (dispatch) => {
    try {
      setLoader(true);
      console.log(sendData);
      const { data } = await api.post("/auth/signup", sendData);
      reset();
      toast.success(data?.message || "User Registerd Successfully");
      navigate("/login");
    } catch (error) {
      console.log(error);
      toast.error(
        error?.response?.data?.message ||
          error?.response?.data?.password ||
          "Internal Server Error",
      );
    } finally {
      setLoader(false);
    }
  };

export const logOutUser = (navigate, toast) => async (dispatch) => {
  try {
    const { data } = await api.post("/auth/signout");

    localStorage.removeItem("auth");

    dispatch({
      type: "LOG_OUT",
    });

    toast.success(data?.message || "Signed out successfully");

    navigate("/logout");
  } catch (error) {
    toast.error(error?.response?.data?.message || "Failed to sign out");
  }
};

export const addUpdateUserAddress = (newAddress, toast) => async (dispatch) => {
  try {
    if (newAddress.addressId) {
      await api.put(`addresses/${newAddress.addressId}`, newAddress);
      toast.success("Address updated successfully");
    } else {
      await api.post("addresses", newAddress);
      toast.success("Address saved successfully");
    }

    await dispatch(getUserAddresses());
    return true;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      "Something went wrong";

    toast.error(message);
    return false;
  }
};

export const getUserAddresses = () => async (dispatch) => {
  dispatch({ type: "ADDRESS_LOADING" });

  try {
    const { data } = await api.get("/users/addresses");

    dispatch({
      type: "USER_ADDRESS",
      payload: data,
    });

    return data;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      "Failed to fetch addresses";

    dispatch({
      type: "ADDRESS_ERROR",
      payload: message,
    });

    return null;
  }
};

export const selectUserCheckoutAddress = (address) => {
  localStorage.setItem("CHECKOUT_ADDRESS", JSON.stringify(address));
  return {
    type: "SELECT_CHECKOUT_ADDRESS",
    payload: address,
  };
};

export const addPaymentMethod = (method) => {
  return {
    type: "ADD_PAYMENT_METHOD",
    payload: method,
  };
};

export const createUserCart = (sendCartItems) => async (dispatch) => {
  try {
    dispatch({ type: "IS_FETCHING" });

    await api.post("/cart/create", sendCartItems);
    await dispatch(getUserCart());
  } catch (error) {
    console.log(error);

    dispatch({
      type: "IS_ERROR",
      payload:
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.response?.data ||
        error?.message ||
        "Failed to create cart Items",
    });
  }
};



export const getUserCart = () => async (dispatch, getState) => {

  try{
    const { data } = await api.get("/carts/users/cart");


    console.log("Cart API response:", data);

    dispatch({
      type: "GET_USER_CART_PRODUCTS",
      payload: data.products || [],
      totalPrice: data.totalPrice ?? 0,
      deliveryCharge: data.deliveryCharge ?? 0,
      finalAmount: data.finalAmount ?? 0,
      cartId: data.cartId ?? null,
    });

    localStorage.setItem(
      "cartItems",
      JSON.stringify(getState().carts.cart)
    );

    return data;

  } catch (error) {

        console.error("Get cart error:", error);
      return null;
  }
}



export const createRazorpayCheckoutOrder = () => async (dispatch) => {
  try {
    // The backend calculates the payable amount from the logged-in user's cart.
    const { data } = await api.post("/payments/razorpay/orders");

    return data;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Unable to create Razorpay order";

    console.error("RAZORPAY ORDER CREATION ERROR:", error);
    throw new Error(message);
  }
};


export const verifyRazorpayPayment = (paymentData) => async (dispatch) => {
  try {
    const { data } = await api.post(
      "/order/users/payments/razorpay",
      paymentData
    );

    dispatch({
      type: "SET_ORDER_CONFIRMATION",
      payload: data,
    });

    // Clear cart/payment data after the backend creates the order.
    // Keep CHECKOUT_ADDRESS for the order confirmation screen.
    localStorage.removeItem("cartItems");
    localStorage.removeItem("client-secret");

    dispatch({ type: "REMOVE_CLIENT_SECRET_ADDRESS" });
    dispatch({ type: "CLEAR_CART" });

    return data;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Razorpay payment verification failed";

    console.error("RAZORPAY PAYMENT VERIFICATION ERROR:", error);
    throw new Error(message);
  }
};



export const createStripePaymentSecret = (sendData) => async (dispatch) => {
  try {
    dispatch({ type: "IS_FETCHING" });

    const { data } = await api.post(
      "/payments/stripe/client-secret",
      sendData
    );

    // Backend returns the client secret as a plain string.
    dispatch({
      type: "CLIENT_SECRET",
      payload: data,
    });

    dispatch({ type: "IS_SUCCESS" });

    return data;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      "Failed to create secure payment session";

    dispatch({
      type: "IS_ERROR",
      payload: message,
    });

    toast.error(message);
    return null;
  }
};

export const stripePaymentConfirmation =
  (sendData, setErrorMessage, setLoading, toast) =>
  async (dispatch) => {
    try {
      setLoading(true);
      setErrorMessage("");

      const { data } = await api.post(
        "/order/users/payments/online",
        sendData
      );

      if (data?.payment?.pgStatus !== "succeeded") {
        throw new Error("The payment could not be verified.");
      }

      dispatch({
        type: "SET_ORDER_CONFIRMATION",
        payload: data,
      });

      // Clear checkout data only after the backend confirms the order.
      localStorage.removeItem("CHECKOUT_ADDRESS");
      localStorage.removeItem("cartItems");
      localStorage.removeItem("client-secret");

      dispatch({ type: "REMOVE_CLIENT_SECRET_ADDRESS" });
      dispatch({ type: "CLEAR_CART" });

      toast.success("Order accepted successfully");

      return data;
    } catch (error) {
      console.error("STRIPE CONFIRMATION ERROR:", error);

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Payment verification failed. Please try again.";

      setErrorMessage(message);
      return null;
    } finally {
      setLoading(false);
    }
  };


export const analyticsAction = () => async (dispatch) => {
  try {
    dispatch({ type: "ANALYTICS_LOADING" });

    const { data } = await api.get("/admin/app/analytics");

    dispatch({
      type: "FETCH_ANALYTICS",
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: "ANALYTICS_ERROR",
      payload:
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Failed to fetch analytics data",
    });
  }
};

export const getSalesOverview = () => async (dispatch) => {
  try {
    dispatch({ type: "SALES_OVERVIEW_LOADING" });

    const { data } = await api.get("/admin/app/sales_summary");

    dispatch({
      type: "FETCH_SALESDATA",
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: "SALES_OVERVIEW_ERROR",
      payload:
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Failed to fetch sales data",
    });
  }
};

export const getOrdersForDashboard =
  (queryString = "") =>
  async (dispatch) => {
    try {
      dispatch({ type: "ORDERS_LOADING" });
      const { data } = await api.get(
        `/admin/orders${queryString ? `?${queryString}` : ""}`,
      );

      dispatch({
        type: "GET_ADMIN_ORDERS",
        payload: data.content,
        pageNumber: data.pageNumber,
        pageSize: data.pageSize,
        totalElements: data.totalElements,
        totalPages: data.totalPages,
        lastPage: data.lastPage,
      });
    } catch (error) {
      dispatch({
        type: "ORDERS_ERROR",
        payload:
          error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.response?.data ||
          error?.message ||
          "Failed to fetch Orders data",
      });
    }
  };

export const updateOrderStatus =
  (orderId, orderStatus, queryString = "", toast, setLoader) =>
  async (dispatch) => {
    console.log("Query: ", queryString);
    try {
      setLoader(true);

      const { data } = await api.put(`/admin/orders/${orderId}/status`, {
        status: orderStatus,
      });

      toast.success(data.message || "Order updated successfully");

      // Refresh orders and analytics with the same filters/page
      await dispatch(getOrdersForDashboard(queryString));
      await dispatch(fetchOrderStats());

      return data;
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
      return error;
    } finally {
      setLoader(false);
    }
  };

export const fetchOrderStats = () => async (dispatch) => {
  try {
    dispatch({ type: "ORDER_STATS_LOADING" });

    const { data } = await api.get("/admin/orderStats");

    dispatch({
      type: "FETCH_ORDER_STATS",
      payload: {
        TotalRevenue: Number(data.TotalRevenue) || 0,
        totalOrders: Number(data.totalOrders) || 0,
        deliveredOrders: Number(data.totalDelivered) || 0,
        processedOrders: Number(data.totalProcessed) || 0,
        cancelledOrders: Number(data.cancelledOrders) || 0,
        pendingOrders: Number(data.pendingOrders) || 0,
        shippedOrders: Number(data.shippedOrders) || 0,
      },
    });
    return data;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Failed to fetch order statistics";

    dispatch({
      type: "ORDER_STATS_ERROR",
      payload: message,
    });

    return null;
  }
};

export const fetchRecentOrders = () => async (dispatch) => {
  try {
    dispatch({ type: "RECENT_ORDERS_LOADING" });

    const { data } = await api.get("/admin/orders/recent");

    dispatch({
      type: "FETCH_RECENT_ORDERS",
      payload: Array.isArray(data) ? data : [],
    });

    return data;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Failed to fetch recent orders";

    dispatch({
      type: "RECENT_ORDERS_ERROR",
      payload: message,
    });

    return null;
  }
};

export const fetchProductsforAdmin =
  (queryString = "") =>
  async (dispatch) => {
    dispatch({ type: "ADMIN_PRODUCTS_LOADING" });

    try {
      const { data } = await api.get(`/admin/products?${queryString}`);

      dispatch({
        type: "FETCH_PRODUCTS_ADMIN",
        payload: data.content,
        pageNumber: data.pageNumber,
        pageSize: data.pageSize,
        totalElements: data.totalElements,
        totalPages: data.totalPages,
        lastPage: data.lastPage,
      });

      return data;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        (typeof error?.response?.data === "string"
          ? error.response.data
          : null) ||
        error?.message ||
        "Failed to fetch products for Admin dashboard";

      dispatch({
        type: "ADMIN_PRODUCTS_ERROR",
        payload: message,
      });

      return null;
    }
  };

// Every category for dropdowns (admin filter + Add Product form).
// Stored in `categoryOptions`, so it never touches pagination.

export const fetchCategoryOptions = () => async (dispatch) => {
  dispatch({ type: "CATEGORY_OPTIONS_LOADING" });

  try {
    const { data } = await api.get(
      "/public/categories?pageNumber=0&pageSize=200",
    );

    const categories = Array.isArray(data?.content) ? data.content : [];

    dispatch({
      type: "FETCH_CATEGORY_OPTIONS",
      payload: categories,
    });

    return categories;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      (typeof error?.response?.data === "string"
        ? error.response.data
        : null) ||
      error?.message ||
      "Failed to fetch category options";

    dispatch({
      type: "CATEGORY_OPTIONS_ERROR",
      payload: message,
    });

    return null;
  }
};

// Create a product, then (optionally) upload its image.
// >>> Match these two URLs to your Spring Boot controller. <<<
export const addNewProduct =
  ({ categoryId, product, imageFile }, toast, setLoader) =>
  async () => {
    try {
      setLoader(true);

      const { data: created } = await api.post(
        `/admin/categories/${categoryId}/product`,
        product,
      );

      let result = created;
      console.log("result:", result);

      if (imageFile) {
        try {
          const form = new FormData();
          form.append("image", imageFile);
          console.log("in the Create product field", imageFile);
          const { data: withImage } = await api.put(
            `/admin/products/${created.productId}/image`,
            form,
          );
          result = withImage;
        } catch (imageError) {
          console.log(imageError);
          toast.error("Product saved, but the image upload failed");
        }
      }

      toast.success("Product added successfully");
      return { ok: true, data: result };
    } catch (error) {
      console.log(error);
      toast.error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          (typeof error?.response?.data === "string" && error.response.data) ||
          "Failed to add product",
      );
      return { ok: false };
    } finally {
      setLoader(false);
    }
  };

export const fetchProductStats = () => async (dispatch) => {
  dispatch({ type: "PRODUCT_STATS_LOADING" });

  try {
    const { data } = await api.get("/admin/productStats");

    dispatch({
      type: "FETCH_PRODUCT_STATS",
      payload: {
        totalActiveProducts: Number(data?.totalActiveProducts) || 0,
        totalCategories: Number(data?.totalCategories) || 0,
        totalOutOfStockProducts: Number(data?.totalOutOfStockProducts) || 0,
        totalProducts: Number(data?.totalProducts) || 0,
      },
    });

    return data;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      (typeof error?.response?.data === "string"
        ? error.response.data
        : null) ||
      error?.message ||
      "Failed to fetch product statistics";

    dispatch({
      type: "PRODUCT_STATS_ERROR",
      payload: message,
    });

    return null;
  }
};

export const fetchRecentProducts = () => async (dispatch) => {
  dispatch({ type: "RECENT_PRODUCTS_LOADING" });

  try {
    const { data } = await api.get("/admin/products/recent");

    const products = Array.isArray(data) ? data : [];

    dispatch({
      type: "FETCH_RECENT_PRODUCTS",
      payload: products,
    });

    return products;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      (typeof error?.response?.data === "string"
        ? error.response.data
        : null) ||
      error?.message ||
      "Failed to fetch recent products";

    dispatch({
      type: "RECENT_PRODUCTS_ERROR",
      payload: message,
    });

    return null;
  }
};

// Update a product, then (optionally) replace its image.
// >>> Match these two URLs to your Spring Boot controller. <<<
export const updateProduct =
  ({ productId, categoryId, product, imageFile }, toast, setLoader) =>
  async () => {
    try {
      setLoader(true);

      const { data: updated } = await api.put(
        `/admin/products/${productId}?categoryId=${categoryId}`,
        product,
      );

      let result = updated;

      if (imageFile) {
        try {
          const form = new FormData();
          form.append("image", imageFile);

          console.log("in the update product field", imageFile);
          const { data: withImage } = await api.put(
            `/admin/products/${productId}/image`,
            form,
          );
          result = withImage;
        } catch (imageError) {
          console.log(imageError);
          toast.error("Product updated, but the image upload failed");
        }
      }

      toast.success("Product updated successfully");
      return { ok: true, data: result };
    } catch (error) {
      console.log(error);
      toast.error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          (typeof error?.response?.data === "string" && error.response.data) ||
          "Failed to update product",
      );
      return { ok: false };
    } finally {
      setLoader(false);
    }
  };

export const deleteProduct = (product, toast) => async (dispatch) => {
  const productId = product?.productId ?? product?.id;
  const productName = product?.productName ?? product?.name ?? "Product";
  try {
    dispatch({ type: "IS_FETCHING" });
    await api.delete(`/admin/product/${productId}`);
    dispatch({ type: "DELETING_PRODUCT", payload: productId });
    dispatch({ type: "IS_SUCCESS" });
    toast.success(`"${productName}" deleted successfully`);
    return true;
  } catch (error) {
    const message =
      error?.response?.data?.message || "Failed to delete product";
    dispatch({ type: "IS_ERROR", payload: message });
    toast.error(message);
    return false;
  }
};

// ----------------------------------
// Seller API Actions
// ----------------------------------

// Error Message setup
const getSellerErrorMessage = (error, fallback) =>
  error?.response?.data?.message ||
  error?.response?.data?.error ||
  (typeof error?.response?.data === "string" ? error.response.data : null) ||
  error?.message ||
  fallback;

// Fetch all sellers
export const fetchAdminSellers =
  (queryString = "") =>
  async (dispatch) => {
    dispatch({ type: "SELLERS_LOADING" });

    try {
      const { data } = await api.get(
        `admin/sellers${queryString ? `?${queryString}` : ""}`,
      );

      dispatch({
        type: "FETCH_ADMIN_SELLERS",
        payload: data,
      });

      return data;
    } catch (error) {
      const message = getSellerErrorMessage(error, "Failed to fetch Sellers");

      dispatch({
        type: "SELLERS_ERROR",
        payload: message,
      });

      return null;
    }
  };

// Create Seller
export const createSeller =
  (sellerData, queryString = "", toast) =>
  async (dispatch) => {
    dispatch({ type: "SELLER_MUTATION_LOADING" });

    try {
      const payload = {
        userName: sellerData.userName,
        email: sellerData.email,
        password: sellerData.password,
        storeName: sellerData.storeName,
        phone: sellerData.phone,
      };

      const { data } = await api.post("/admin/sellers", payload);

      toast?.success("Seller created successfully");

      dispatch({ type: "SELLER_MUTATION_SUCCESS" });

      await dispatch(fetchAdminSellers(queryString));

      return { ok: true, data };
    } catch (error) {
      const message = getSellerErrorMessage(error, "Failed to create seller");

      dispatch({
        type: "SELLER_MUTATION_ERROR",
        payload: message,
      });

      toast?.error(message);
      return { ok: false, error };
    }
  };

// fetch seller by ID
export const fetchSellerById = (sellerId) => async (dispatch) => {
  try {
    const { data } = await api.get(`/admin/seller/${sellerId}`);

    return data;
  } catch (error) {
    const message = getSellerErrorMessage(
      error,
      "Failed to fetch seller details",
    );

    return { error: message };
  }
};

// update seller
export const updateSeller =
  (sellerId, sellerData, queryString = "", toast) =>
  async (dispatch) => {
    dispatch({ type: "SELLER_MUTATION_LOADING" });

    try {
      const payload = {
        userName: sellerData.userName,
        email: sellerData.email,
        storeName: sellerData.storeName,
        phone: sellerData.phone,
      };

      // Password is optional during update.
      if (sellerData.password?.trim()) {
        payload.password = sellerData.password;
      }

      const { data } = await api.put(`/admin/seller/${sellerId}`, payload);

      toast?.success("Seller updated successfully");

      dispatch({ type: "SELLER_MUTATION_SUCCESS" });
      await dispatch(fetchAdminSellers(queryString));

      return { ok: true, data };
    } catch (error) {
      const message = getSellerErrorMessage(error, "Failed to update seller");

      dispatch({
        type: "SELLER_MUTATION_ERROR",
        payload: message,
      });

      toast?.error(message);

      return { ok: false, error };
    }
  };

// Delete or deactivate seller
export const deleteSeller =
  (sellerId, queryString = "", toast) =>
  async (dispatch) => {
    dispatch({ type: "SELLER_MUTATION_LOADING" });

    try {
      const { data } = await api.delete(`/admin/seller/${sellerId}`);

      toast?.success(
        data?.message || "Seller operation completed successfully",
      );

      dispatch({ type: "SELLER_MUTATION_SUCCESS" });

      await dispatch(fetchAdminSellers(queryString));

      return { ok: true, data };
    } catch (error) {
      const message = getSellerErrorMessage(error, "Failed to delete seller");

      dispatch({
        type: "SELLER_MUTATION_ERROR",
        payload: message,
      });

      toast?.error(message);

      return { ok: false, error };
    }
  };

// Update Seller Status
export const updateSellerStatus =
  (sellerId, sellerStatus, queryString = "", toast) =>
  async (dispatch) => {
    dispatch({ type: "SELLER_MUTATION_LOADING" });

    try {
      const { data } = await api.patch(`/admin/seller/${sellerId}/status`, {
        sellerStatus,
      });

      toast?.success(
        `Seller ${sellerStatus === "ACTIVE" ? "activated" : "deactivated"} successfully`,
      );

      dispatch({ type: "SELLER_MUTATION_SUCCESS" });

      await dispatch(fetchAdminSellers(queryString));

      return { ok: true, data };
    } catch (error) {
      const message = getSellerErrorMessage(
        error,
        "Failed to update seller status",
      );

      dispatch({
        type: "SELLER_MUTATION_ERROR",
        payload: message,
      });

      toast?.error(message);

      return { ok: false, error };
    }
  };

// Fetch Seller Statistics
export const fetchSellerStats = () => async (dispatch) => {
  dispatch({ type: "SELLER_STATS_LOADING" });

  try {
    const { data } = await api.get("/admin/sellerStats");

    dispatch({
      type: "FETCH_SELLER_STATS",
      payload: data,
    });

    return data;
  } catch (error) {
    const message = getSellerErrorMessage(
      error,
      "Failed to fetch seller statistics",
    );

    dispatch({
      type: "SELLER_STATS_ERROR",
      payload: message,
    });

    return null;
  }
};

// ----------------------------------
//  Admin Customer API Actions
// ----------------------------------

// Common Customer Error message
const getCustomerErrorMessage = (error, fallback) =>
  error?.response?.data?.message ||
  error?.response?.data?.error ||
  (typeof error?.response?.data === "string" ? error.response.data : null) ||
  error?.message ||
  fallback;

// Fetch all Customers
export const fetchAdminCustomers =
  (queryString = "") =>
  async (dispatch) => {
    dispatch({ type: "CUSTOMERS_LOADING" });

    try {
      const { data } = await api.get(
        `/admin/customers${queryString ? `?${queryString}` : ""}`,
      );

      dispatch({
        type: "FETCH_ADMIN_CUSTOMERS",
        payload: data,
      });

      return data;
    } catch (error) {
      const message = getCustomerErrorMessage(
        error,
        "failed to fetch customer",
      );

      dispatch({
        type: "CUSTOMERS_ERROR",
        payload: message,
      });

      return null;
    }
  };

// Fetch Customer statistics
export const fetchCustomerStats = () => async (dispatch) => {
  dispatch({ type: "CUSTOMER_STATS_LOADING" });

  try {
    const { data } = await api.get("/admin/customers/stats");

    dispatch({
      type: "FETCH_CUSTOMER_STATS",
      payload: data,
    });

    return data;
  } catch (error) {
    const message = getCustomerErrorMessage(
      error,
      "Failed to fetch customer statistics",
    );

    dispatch({
      type: "CUSTOMER_STATS_ERROR",
      payload: message,
    });

    return null;
  }
};

// Fetch Customer details
export const fetchCustomerDetails = (customerId) => async (dispatch) => {
  dispatch({ type: "CUSTOMER_DETAILS_LOADING" });

  try {
    const { data } = await api.get(`/admin/customers/${customerId}`);

    dispatch({
      type: "FETCH_CUSTOMER_DETAILS",
      payload: data,
    });

    return data;
  } catch (error) {
    const message = getCustomerErrorMessage(
      error,
      "Failed to fetch customer details",
    );

    dispatch({
      type: "CUSTOMER_DETAILS_ERROR",
      payload: message,
    });

    return null;
  }
};

// Update customer status
export const updateCustomerStatus =
  (customerId, customerStatus, queryString = "", toast) =>
  async (dispatch) => {
    dispatch({ type: "CUSTOMER_MUTATION_LOADING" });

    try {
      const { data } = await api.patch(
        `/admin/customers/${customerId}/status`,
        { customerStatus },
      );

      toast?.success(
        `Customer ${customerStatus === "ACTIVE" ? "activated" : "deactivated"} successfully`,
      );

      dispatch({
        type: "CUSTOMER_MUTATION_SUCCESS",
      });

      // refresh customer list after successful update
      await dispatch(fetchAdminCustomers(queryString));

      return { ok: true, data };
    } catch (error) {
      const message = getCustomerErrorMessage(
        error,
        "Failed to update customer status",
      );

      dispatch({
        type: "CUSTOMER_MUTATION_ERROR",
        payload: message,
      });

      toast?.error(message);

      return { ok: false, error: message };
    }
  };

// ==========================================
// Customer - My Profile
// ==========================================

// Fetch the currently authenticated user's profile
export const getMyProfile = () => async (dispatch) => {
  dispatch({ type: "PROFILE_LOADING" });

  try {
    const { data } = await api.get("/user/profile");

    dispatch({
      type: "FETCH_MY_PROFILE",
      payload: data,
    });

    return data;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      (typeof error?.response?.data === "string"
        ? error.response.data
        : null) ||
      error?.message ||
      "Failed to fetch profile";

    dispatch({
      type: "PROFILE_ERROR",
      payload: message,
    });

    return null;
  }
};

// Update the currently authenticated user's profile
export const updateMyProfile = (profileData) => async (dispatch) => {
  dispatch({ type: "PROFILE_UPDATE_LOADING" });

  try {
    const payload = {
      phone: profileData.phone,
      gender: profileData.gender,
    };

    const { data } = await api.put("/user/profile", payload);

    dispatch({
      type: "PROFILE_UPDATED",
      payload: data,
    });

    return { ok: true, data };
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      (typeof error?.response?.data === "string"
        ? error.response.data
        : null) ||
      error?.message ||
      "Failed to update profile";

    dispatch({
      type: "PROFILE_UPDATE_ERROR",
      payload: message,
    });

    return { ok: false, error: message };
  }
};

// Change password
export const changeMyPassword = (passwordData) => async (dispatch) => {
  dispatch({ type: "PASSWORD_UPDATE_LOADING" });

  try {
    const payload = {
      currentPassword: passwordData.currentPassword,
      newPassword: passwordData.newPassword,
    };

    const { data } = await api.put("/user/profile/change-password", payload);

    dispatch({
      type: "PASSWORD_UPDATE_SUCCESS",
    });

    return { ok: true, data };
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      (typeof error?.response?.data === "string"
        ? error.response.data
        : null) ||
      error?.message ||
      "Failed to update password";

    dispatch({
      type: "PASSWORD_UPDATE_ERROR",
      payload: message,
    });

    return { ok: false, error: message };
  }
};

export const deleteUserAddress = (addressId, toast) => async (dispatch) => {
  dispatch({ type: "ADDRESS_MUTATION_LOADING" });

  try {
    await api.delete(`/addresses/${addressId}`);

    toast.success("Address deleted successfully");

    await dispatch(getUserAddresses());
    dispatch({ type: "ADDRESS_MUTATION_SUCCESS" });

    return true;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      "Failed to delete address";

    dispatch({
      type: "ADDRESS_MUTATION_ERROR",
      payload: message,
    });

    toast.error(message);
    return false;
  }
};

// ==========================================
// Customer - My Orders
// ==========================================

export const getMyOrders =
  (queryString = "pageNumber=0&pageSize=10&sortBy=orderDate&sortOrder=desc") =>
  async (dispatch) => {
    try {
      // Start loading
      dispatch({ type: "MY_ORDERS_LOADING" });

      // Fetch orders belonging to the logged-in customer
      const { data } = await api.get(`/user/orders?${queryString}`);

      // Store orders and pagination details in Redux
      dispatch({
        type: "FETCH_MY_ORDERS",
        payload: data.content || [],
        pageNumber: data.pageNumber,
        pageSize: data.pageSize,
        totalElements: data.totalElements,
        totalPages: data.totalPages,
        lastPage: data.lastPage,
      });

      return data;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Failed to fetch your orders";

      dispatch({
        type: "MY_ORDERS_ERROR",
        payload: message,
      });

      return null;
    }
  };

// Seller APIs
const getSellerProductErrorMessage = (error, fallback) =>
  error?.response?.data?.message ||
  error?.response?.data?.error ||
  (typeof error?.response?.data === "string" ? error.response.data : null) ||
  error?.message ||
  fallback;

// Fetch the logged-in seller's products.
export const fetchSellerProducts =
  (queryString = "") =>
  async (dispatch) => {
    dispatch({ type: "SELLER_PRODUCTS_LOADING" });

    try {
      const { data } = await api.get(
        `/seller/products${queryString ? `?${queryString}` : ""}`,
      );

      dispatch({
        type: "FETCH_SELLER_PRODUCTS",
        payload: data.content ?? [],
        pageNumber: data.pageNumber,
        pageSize: data.pageSize,
        totalElements: data.totalElements,
        totalPages: data.totalPages,
        lastPage: data.lastPage,
      });

      return data;
    } catch (error) {
      dispatch({
        type: "SELLER_PRODUCTS_ERROR",
        payload: getSellerProductErrorMessage(
          error,
          "Failed to fetch your products",
        ),
      });

      return null;
    }
  };

// Add a product, then upload its image if supplied.
export const createSellerProduct =
  ({ categoryId, product, imageFile }, toast, setLoader) =>
  async () => {
    try {
      setLoader(true);

      const { data: created } = await api.post(
        `/seller/categories/${categoryId}/products`,
        product,
      );

      if (imageFile) {
        const form = new FormData();
        form.append("image", imageFile);

        await api.put(`/seller/products/${created.productId}/image`, form);
      }

      toast.success("Product added successfully");
      return { ok: true, data: created };
    } catch (error) {
      const message = getSellerProductErrorMessage(
        error,
        "Failed to add product",
      );

      toast.error(message);
      return { ok: false };
    } finally {
      setLoader(false);
    }
  };

// Update an existing seller product.
export const updateSellerProduct =
  ({ productId, product, imageFile }, toast, setLoader) =>
  async () => {
    try {
      setLoader(true);

      const { data: updated } = await api.put(
        `/seller/products/${productId}`,
        product,
      );

      if (imageFile) {
        const form = new FormData();
        form.append("image", imageFile);

        await api.put(`/seller/products/${productId}/image`, form);
      }

      toast.success("Product updated successfully");
      return { ok: true, data: updated };
    } catch (error) {
      const message = getSellerProductErrorMessage(
        error,
        "Failed to update product",
      );

      toast.error(message);
      return { ok: false };
    } finally {
      setLoader(false);
    }
  };

// Delete a seller-owned product.
export const deleteSellerProduct = (product, toast) => async () => {
  const productId = product.productId ?? product.id;
  const productName = product.productName ?? product.name ?? "Product";

  try {
    await api.delete(`/seller/products/${productId}`);

    toast.success(`"${productName}" deleted successfully`);
    return true;
  } catch (error) {
    toast.error(
      getSellerProductErrorMessage(error, "Failed to delete product"),
    );
    toast.error(message);

    return false;
  }
};



// ==========================================
// Seller - Orders
// ==========================================

// Fetch paginated orders containing this seller's products.
export const fetchSellerOrders =
  (queryString = "") =>
  async (dispatch) => {
    try {
      dispatch({ type: "SELLER_ORDERS_LOADING" });

      const { data } = await api.get(
        `/seller/orders${queryString ? `?${queryString}` : ""}`
      );

      dispatch({
        type: "FETCH_SELLER_ORDERS",
        payload: data.content ?? [],
        pageNumber: data.pageNumber,
        pageSize: data.pageSize,
        totalElements: data.totalElements,
        totalPages: data.totalPages,
        lastPage: data.lastPage,
      });

      return data;
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Failed to fetch seller orders";

      dispatch({
        type: "SELLER_ORDERS_ERROR",
        payload: message,
      });

      return null;
    }
  };

// Fetch the seller's order items for a particular order.
export const fetchSellerOrderDetails = (orderId) => async (dispatch) => {
  try {
    dispatch({ type: "SELLER_ORDER_DETAILS_LOADING" });

    const { data } = await api.get(`/seller/orders/${orderId}`);

    dispatch({
      type: "FETCH_SELLER_ORDER_DETAILS",
      payload: data,
    });

    return data;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Failed to fetch order details";

    dispatch({
      type: "SELLER_ORDER_DETAILS_ERROR",
      payload: message,
    });

    return null;
  }
};

// Update the fulfillment status of one seller-owned order item.
export const updateSellerOrderItemStatus =
  (orderItemId, status) =>
  async (dispatch) => {
    try {
      dispatch({
        type: "SELLER_ORDER_STATUS_UPDATING",
        payload: orderItemId,
      });

      const { data } = await api.patch(
        `/seller/orders/items/${orderItemId}/status`,
        { status }
      );

      // Update the item in both the order list and order details.
      dispatch({
        type: "SELLER_ORDER_STATUS_UPDATED",
        payload: data,
      });

      return { success: true, data };
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Failed to update fulfillment status";

      dispatch({
        type: "SELLER_ORDER_STATUS_UPDATE_ERROR",
        payload: message,
      });

      return { success: false, message };
    }
  };

  // Fetch dashboard statistics and widgets for the logged-in seller.
export const fetchSellerDashboard = () => async (dispatch) => {
  try {
    dispatch({ type: "SELLER_DASHBOARD_LOADING" });

    const { data } = await api.get("/seller/dashboard");

    dispatch({
      type: "FETCH_SELLER_DASHBOARD",
      payload: data,
    });

    return data;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Failed to fetch seller dashboard";

    dispatch({
      type: "SELLER_DASHBOARD_ERROR",
      payload: message,
    });

    return null;
  }
};



// Fetch analytics data for the logged-in seller.
// fromDate and toDate are passed as query parameters.
export const fetchSellerAnalytics = (fromDate, toDate) => async (dispatch) => {
  try {
    dispatch({ type: "SELLER_ANALYTICS_LOADING" });

    const { data } = await api.get("/seller/analytics", {
      params: {
        fromDate,
        toDate,
      },
    });

    dispatch({
      type: "FETCH_SELLER_ANALYTICS",
      payload: data,
    });

    return data;
  } catch (error) {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Failed to fetch seller analytics";

    dispatch({
      type: "SELLER_ANALYTICS_ERROR",
      payload: message,
    });

    return null;
  }
};

