import type { Rootstate } from "@/app/store";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

type Role = {
    role?: 'user' | 'admin'
}

export function ProtectedRoute({ role }: Role) {
    const token = useSelector((state: Rootstate) => state.auth.token)
    const user = useSelector((state: Rootstate) => state.auth.user)


    if (!token) return <Navigate to={'/login'} replace />

    if (role && user?.role !== role) {
        return <Navigate to={user?.role === 'admin' ? '/admin/users' : '/user/dashboard'} replace />
    }

    return <Outlet />

}