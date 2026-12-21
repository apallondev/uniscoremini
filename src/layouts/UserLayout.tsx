import { Outlet } from "react-router-dom"
import UserNavbar from "../components/UserNavbar"

function UserLayout() {
    return (
        <>
            <UserNavbar />
            <div className="w-full px-10 py-2">
                <Outlet />
            </div>

        </>
    )
}

export default UserLayout
