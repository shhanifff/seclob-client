import { configureStore } from "@reduxjs/toolkit";
import { productApi } from "./service/productApi";
import { authApi } from "./service/authApi";
import { cartApi } from "./service/cartApi";
import { wishlistApi } from "./service/wishlistApi";
import { categoryApi } from "./service/categoryApi";

export const store = configureStore({
  reducer: {
    [productApi.reducerPath]: productApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [cartApi.reducerPath]: cartApi.reducer,
    [wishlistApi.reducerPath]: wishlistApi.reducer,
    [categoryApi.reducerPath]: categoryApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      productApi.middleware,
      authApi.middleware,
      cartApi.middleware,
      wishlistApi.middleware,
      categoryApi.middleware
    ),
});
