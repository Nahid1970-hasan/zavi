import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const placeholderApi = createApi({
  reducerPath: 'placeholderApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://jsonplaceholder.typicode.com',
  }),
  endpoints: (builder) => ({
    getPosts: builder.query({
      query: (limit = 5) => `/posts?_limit=${limit}`,
    }),
    getPostById: builder.query({
      query: (id) => `/posts/${id}`,
    }),
  }),
})

export const { useGetPostsQuery, useGetPostByIdQuery } = placeholderApi
