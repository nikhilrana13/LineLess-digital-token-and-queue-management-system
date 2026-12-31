import { createApi } from "@reduxjs/toolkit/query/react";
import baseQueryWithAuth from "./baseQuery";

export const QueueApi = createApi({
    reducerPath: "QueueApi",
    baseQuery: baseQueryWithAuth,
    tagTypes: ["QueueApi"],
    endpoints: (builder) => ({
        StartQueue: builder.mutation({
            query: () => ({
                url: "/api/queue/start",
                method: "POST"
            }),
            invalidatesTags: ["QueueApi"]
        }),
        GetCurrentQueue: builder.query({
            query: () => "/api/queue/current",
            providesTags: ["QueueApi"]
        }),
        UpdateQueueStatus: builder.mutation({
            query: (status) => ({
                url: "/api/queue/status-update",
                method: "PATCH",
                body: { status }
            }),
            invalidatesTags: ["QueueApi"]
        }),
        GetQueueStats: builder.query({
            query: ({ date } = {}) => ({
                url: "/api/queue/stats",
                params: date ? { date } : undefined
            }),
            providesTags: ["QueueApi"]
        }),
        CallNextToken: builder.mutation({
            query: () => ({
                url: "/api/queue/call-next",
                method: "POST"
            }),
            invalidatesTags: ["QueueApi"]
        }),
        GetAllQueue: builder.query({
            query: ({ date, status } = {}) => {
                const params = {}
                if (date) params.date = date
                if (status) params.status = status
                return {
                    url: "/api/queue/all",
                    params
                }
            },
            providesTags: ["QueueApi"]
        })
    })
})

export const {
    useStartQueueMutation,
    useGetCurrentQueueQuery,
    useUpdateQueueStatusMutation,
    useGetQueueStatsQuery,
    useCallNextTokenMutation,
    useGetAllQueueQuery
} = QueueApi