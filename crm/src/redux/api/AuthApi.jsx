import { createApi } from '@reduxjs/toolkit/query/react'
import baseQueryWithAuth from './BaseQuery'

export const AuthApi = createApi({
  reducerPath: 'AuthApi',
  baseQuery: baseQueryWithAuth,
  tagTypes: ['Auth'],
  endpoints: builder => ({
    // Signup
    RegisterUser: builder.mutation({
      query: formdata => ({
        url: '/api/auth/register',
        method: 'POST',
        body: formdata
      }),
      invalidatesTags: ['Auth']
    }),
    // Login
    LoginUser: builder.mutation({
      query: formdata => ({
        url: '/api/auth/login',
        method: 'POST',
        body: formdata
      }),
      invalidatesTags: ['Auth']
    }),
     // Logout
    LogoutUser: builder.mutation({
      query: () => ({
        url: '/api/auth/logout',
        method: 'POST',
      }),
    }),
  })
})

export const {useRegisterUserMutation,useLoginUserMutation,useLogoutUserMutation} = AuthApi 
