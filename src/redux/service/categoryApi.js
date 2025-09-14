import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const categoryApi = createApi({
  reducerPath: "categoryApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://seclob-server-421k.onrender.com/api",
  }),
  tagTypes: ["Category"],
  endpoints: (builder) => ({
    addCategory: builder.mutation({
      query: (categoryData) => ({
        url: "addCategory",
        method: "POST",
        body: categoryData,
        headers: { "Content-Type": "application/json" },
      }),
      invalidatesTags: ["Category"],
    }),

    addSubCategory: builder.mutation({
      query: (subCategoryData) => ({
        url: "addSubCategory",
        method: "POST",
        body: subCategoryData,
        headers: { "Content-Type": "application/json" },
      }),
      invalidatesTags: ["Category"],
    }),

    getCategory: builder.query({
      query: () => "getCategory",
      providesTags: ["Category"],
    }),
  }),
});

export const {
  useAddCategoryMutation,
  useAddSubCategoryMutation,
  useGetCategoryQuery,
} = categoryApi;
