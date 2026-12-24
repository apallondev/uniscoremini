import type { Rootstate } from "@/app/store"
import { logOut } from "@/features/authSlice"
import { useDispatch, useSelector } from "react-redux"

function AdminNavbar() {
  const dispatch = useDispatch()
  const user = useSelector((state: Rootstate) => state.auth.user)
  return (
    <nav className="w-full py-5 px-10  flex items-end justify-end">
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-600">{user?.email}</span>
        <button onClick={() => dispatch(logOut())} className="border border-gray-400 text-md
                 rounded-4xl px-2 py-1 cursor-pointer hover:bg-red-700 hover:text-white hover:border-0">Chiqish</button>
      </div>

    </nav>
  )
}

export default AdminNavbar
