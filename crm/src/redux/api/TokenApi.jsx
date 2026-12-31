import { createApi } from '@reduxjs/toolkit/query/react'
import baseQueryWithAuth from './baseQuery'

export const TokenApi = createApi({
  reducerPath: 'TokenApi',
  baseQuery: baseQueryWithAuth,
  tagTypes: ['TokenApi'],
  endpoints: builder => ({
    GetQueueTokens: builder.query({
      query: ({ date, page = 1, limit = 20, status } = {}) => {
        const params = { page, limit }
        if (date) params.date = date
        if (status) params.status = status
        return {
          url: '/api/crm/tokens/history',
          params
        }
      },
      providesTags: ['TokenApi']
    }),
    SkipToken: builder.mutation({
      query: tokenId => ({
        url: `/api/crm/tokens/${tokenId}/skip`,
        method: 'PATCH'
      }),
      invalidatesTags: ['TokenApi']
    })
  })
})

export const {
  useGetQueueTokensQuery,
  useSkipTokenMutation
} = TokenApi
