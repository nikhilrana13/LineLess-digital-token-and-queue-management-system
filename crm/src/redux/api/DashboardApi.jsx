import { createApi } from "@reduxjs/toolkit/query/react";
import baseQueryWithAuth from "./baseQuery";





export const DashboardApi = createApi({
    reducerPath:"DashboardApi",
    baseQuery:baseQueryWithAuth,
    tagTypes: ['DashboardApi'],
    endpoints:(builder)=>({
    GetDashboardStats: builder.query({
      query: () => '/api/crm/dashboard/stats',
      providesTags: ['DashboardApi'],
    }),
    GetRecentTokens: builder.query({
      query: () => '/api/crm/dashboard/recent-tokens',
      providesTags: ['DashboardApi'],
    }),
    })
})

export const {useGetDashboardStatsQuery,useGetRecentTokensQuery} = DashboardApi