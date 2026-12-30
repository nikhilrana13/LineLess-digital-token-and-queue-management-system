import { createApi } from '@reduxjs/toolkit/query/react'
import baseQueryWithAuth from './baseQuery'

export const BusinessApi = createApi({
  reducerPath: 'BusinessApi',
  baseQuery: baseQueryWithAuth,
  tagTypes:["BusinessApi"],
  endpoints: (builder) => ({
    // onboarding
    CreateBusiness: builder.mutation({
      query: (businessData) => ({
        url: '/api/business/onboarding',
        method: 'POST',
        body: businessData
      }),
      invalidatesTags:["BusinessApi"]
    }),
    GetBusinessDetails: builder.query({
      query: () => '/api/business/details',
      providesTags: ['BusinessApi'],
    }),
    
  })
})

export const {
  useCreateBusinessMutation,
  useGetBusinessDetailsQuery,
} = BusinessApi