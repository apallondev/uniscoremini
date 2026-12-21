import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../features/authSlice'
import { authApi } from "../service/authApi";
import { userApi } from "../service/userApi";


export const store = configureStore({
    reducer: {
        auth: authReducer,
        [authApi.reducerPath]: authApi.reducer,
        [userApi.reducerPath]: userApi.reducer
    },
    middleware: (getDefault) => getDefault().concat(authApi.middleware, userApi.middleware)
})

export type Rootstate = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch