import { Outlet } from "react-router-dom"

function UserLayout() {
    return (
        <>
            {/* User Navbaram qvorishimiz mumkn Outlet ozi nima dsez botta router.tsxga kirsez User Layout bor kotta element ichidegi children Routela shu Outletda turadi okaayy */}
            <Outlet />

        </>
    )
}

export default UserLayout
