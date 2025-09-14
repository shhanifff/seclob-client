import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const wishlistApi = createApi({
  reducerPath: "wishlistApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://seclob-server-421k.onrender.com/api",
  }),
  tagTypes: ["Wishlist"],
  endpoints: (builder) => ({
    addToWishlist: builder.mutation({
      query: (wishlistData) => ({
        url: "/addToWishlist",
        method: "PATCH",
        body: wishlistData,
      }),
      invalidatesTags: ["Wishlist"],
    }),

    removeFromWishlist: builder.mutation({
      query: (wishlistData) => ({
        url: "/removeFromWishlist",
        method: "PATCH",
        body: wishlistData,
      }),
      invalidatesTags: ["Wishlist"],
    }),

    getWishlistByUserId: builder.query({
      query: (userId) => `/wishlistByid/${userId}`,
      providesTags: ["Wishlist"],
    }),
  }),
});

export const {
  useAddToWishlistMutation,
  useRemoveFromWishlistMutation,
  useGetWishlistByUserIdQuery,
} = wishlistApi;
