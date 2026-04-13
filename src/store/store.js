import { configureStore } from "@reduxjs/toolkit";
import publicDataReducer from "../features/page/navbar_slice";
import pageReducer from "../features/page/page_slice";
import userReducer from "../features/user/user_slice";
import cartReducer from "../features/cart/cart_slice";

export const store = configureStore({
  reducer: {
    publicData: publicDataReducer,
    page: pageReducer,
    user: userReducer,
    cart: cartReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});
