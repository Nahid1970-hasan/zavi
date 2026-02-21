import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.escuelajs.co/api/v1',
  }),
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: (params) => {
        const searchParams = new URLSearchParams(params || {})
        const query = searchParams.toString()
        return query ? `/products?${query}` : '/products'
      },
    }),
    getProductById: builder.query({
      query: (id) => `/products/${id}`,
    }),
    getCategories: builder.query({
      query: () => '/categories',
    }),
    getProductsByCategory: builder.query({
      query: (categoryId) => `/products/?categoryId=${categoryId}`,
    }),
  }),
})

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetCategoriesQuery,
  useGetProductsByCategoryQuery,
} = productsApi
