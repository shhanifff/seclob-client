import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const cartApi = createApi({
  reducerPath: "cartApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://seclob-server-421k.onrender.com/api",
  }),
  tagTypes: ["Cart"], 
  endpoints: (builder) => ({
    addToCart: builder.mutation({
      query: (cartData) => ({
        url: "/addToCart",
        method: "PATCH",
        body: cartData,
      }),
      invalidatesTags: ["Cart"],
    }),
    getCartByUserId: builder.query({
      query: (userId) => `/cartById/${userId}`,
      providesTags: ["Cart"],
    }),
    removeFromCart: builder.mutation({
      query: (cartData) => ({
        url: "/removeFromCart",
        method: "PATCH",
        body: cartData,
      }),
      invalidatesTags: ["Cart"], 
    }),
  }),
});

export const {
  useAddToCartMutation,
  useGetCartByUserIdQuery,
  useRemoveFromCartMutation,
} = cartApi;
