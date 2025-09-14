import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://seclob-server-421k.onrender.com/api",
  }),
  endpoints: (builder) => ({
    allProduct: builder.query({
      query: ({ page = 1, limit = 6, search = "", subcategories = [] }) => {
        const subQuery =
          subcategories.length > 0
            ? `&subCategory=${subcategories.join(",")}`
            : "";
        return `/products?page=${page}&limit=${limit}&search=${search}${subQuery}`;
      },
      providesTags: ["Product"],
    }),

    addProduct: builder.mutation({
      query: (formData) => ({
        url: "/addProduct",
        method: "POST",
        body: formData,
      }),
    }),

    productById: builder.query({
      query: (id) => `/api/products/${id}`,
      providesTags: ["Product"],
    }),
  }),
});

export const {
  useAllProductQuery,
  useAddProductMutation,
  useProductByIdQuery,
} = productApi;
