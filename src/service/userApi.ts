import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from './baseQuery'
import type { UpdateUser, User, UsersResponse } from "../features/users/types";



export const userApi = createApi({
    reducerPath: 'userApi',
    baseQuery,
    tagTypes: ['User'],
    endpoints: (build) => ({
        getUsers: build.query<UsersResponse, { limit: number, skip: number }>({
            query: ({ limit, skip }) => ({
                url: '/users',
                params: { limit, skip }
            }),
            providesTags: ['User']
        }),
        getUserById: build.query<User, number>({
            query: (id) => ({
                url: `/users/${id}`
            }),
            providesTags: ['User']
        }),
        updateUser: build.mutation<User, UpdateUser>({
            query: ({ id, ...body }) => ({
                url: `/users/${id}`,
                method: 'PUT',
                body

            })
        })

    })
})

export const { useGetUsersQuery, useLazyGetUserByIdQuery, useUpdateUserMutation } = userApi