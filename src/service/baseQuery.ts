import { fetchBaseQuery, type BaseQueryFn, type FetchArgs, type FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { baseURL } from "../libs/config";
import type { Rootstate } from "../app/store";
import { logOut } from "../features/authSlice";


const rawBaseQuery = fetchBaseQuery({
    baseUrl: baseURL,
    prepareHeaders: (headers, { getState }) => {
        const token = (getState() as Rootstate).auth.token
        if (token) {
            headers.set('Authorization', `Bearer ${token}`)
            return headers
        }

    }
})

export const baseQuery: BaseQueryFn<
    string | FetchArgs,
    unknown, FetchBaseQueryError> = async (args, api, extraOptions) => {
        const result = await rawBaseQuery(args, api, extraOptions)

        if (result.error) {
            const status = result.error.status


            if (status === 401) {
                localStorage.removeItem('token')
                localStorage.removeItem('user')
                api.dispatch(logOut())

            }

            if (status === 403) {
                alert('Sizda bu yerga kirishda ruhsat yoq')
            }
            if (typeof status === 'number' && status >= 500) {
                alert('Server xatosi')
            }
            if (status === 'FETCH_ERROR') {
                alert('Serverga ulanib bolmadi')
            }
        }



        return result
    }