import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from './baseQuery'
import type { LoginBody, Loginresponse } from "../features/users/types";



export const authApi = createApi({
    reducerPath: 'authApi',
    baseQuery,
    endpoints: (build) => ({
        login: build.mutation<Loginresponse, LoginBody>({
            query: (body) => ({
                url: '/auth/login',
                method: 'POST',
                body

            })
        })
    })
})

export const { useLoginMutation , } = authApi