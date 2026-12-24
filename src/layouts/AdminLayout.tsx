import AdminNavbar from "@/components/AdminNavbar"
import AdminSidebar from "@/components/AdminSidebar"
import { Outlet } from "react-router-dom"

function AdminLayout() {
    return (
        <main className="w-full flex">
            <div className="w-[20%]">
                <AdminSidebar />
            </div>
            <div className="w-[80%] flex flex-col">
                <AdminNavbar />
                <Outlet />
            </div>
        </main>
    )
}

export default AdminLayout
