import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "./users/types"

type AuthState = {
    token: string | null,
    user: User | null;
}

const savedUser = localStorage.getItem('user')

const initialState: AuthState = {
    token: localStorage.getItem('token'),
    user: savedUser ? JSON.parse(savedUser) : null
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser: (state, action: PayloadAction<{ token: string, user: User }>) => {
            state.token = action.payload.token
            state.user = action.payload.user
        },
        logOut: (state) => {
            state.token = null
            state.user = null
            localStorage.removeItem('token')
        }
    }
})

export const { setUser, logOut } = authSlice.actions
export default authSlice.reducer