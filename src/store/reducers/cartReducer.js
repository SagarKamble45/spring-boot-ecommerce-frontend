
const initialState = {
  cart: [],
  totalPrice: 0,
  deliveryCharge: 0,
  finalAmount: 0,
  cartId: null,
};

export const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_CART": {
      const productToAdd = action.payload;

      const existingProduct = state.cart.find(
        (item) => item.productId === productToAdd.productId
      );

      if (existingProduct) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.productId === productToAdd.productId
              ? productToAdd
              : item
          ),
        };
      }

      return {
        ...state,
        cart: [...state.cart, productToAdd],
      };
    }

    case "REMOVE_CART":
      return {
        ...state,
        cart: state.cart.filter(
          (item) => item.productId !== action.payload.productId
        ),
      };

    case "GET_USER_CART_PRODUCTS":
      return {
        ...state,
        cart: action.payload || [],
        totalPrice: action.totalPrice ?? 0,
        deliveryCharge: action.deliveryCharge ?? 0,
        finalAmount: action.finalAmount ?? 0,
        cartId: action.cartId ?? null,
      };

    case "CLEAR_CART":
      return initialState;

    default:
      return state;
  }
};
