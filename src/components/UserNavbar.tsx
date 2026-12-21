import { useDispatch } from "react-redux"
import { NavLink, useNavigate } from "react-router-dom"
import { logOut } from "../features/authSlice"
const links = [
    { path: '/user/dashboard', title: 'Bosh sahifa', },
    { path: '/user/reyting', title: 'Reyting', },
    { path: '/user/profile', title: 'Profile', }
]

function UserNavbar() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const handleLogOut = () => {
        dispatch(logOut())
        navigate('/login')
    }

    return (
        <nav className="w-full  px-10 py-4 border-b-2  border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <h1>UniScore</h1>
                <div className="flex items-center gap-3">
                    {links.map((link, index) => (
                        <NavLink
                            key={index}
                            to={link.path}
                            className={({ isActive }) =>
                                `px-4 py-2 rounded-full text-sm font-semibold ${isActive ? 'bg-bgPrimary text-white' : 'text-ink hover:text-primary'
                                }`
                            }
                        >
                            {link.title}
                        </NavLink>
                    ))}
                </div>
            </div>
            <div>
                <button onClick={handleLogOut} className="border border-gray-400 text-md
                 rounded-4xl px-2 py-1 cursor-pointer hover:bg-red-700 hover:text-white hover:border-0">Chiqish</button>
            </div>


        </nav>
    )
}

export default UserNavbar