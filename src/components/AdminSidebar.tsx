import { NavLink } from "react-router-dom"

function AdminSidebar() {
  return (
    <aside className="bg-green-950 min-h-screen flex flex-col gap-10 px-10 py-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-orange-500 flex items-center justify-center rounded-xl">
          <h2 className="">UE</h2>
        </div>
        <h1 className="text-white text-xl">
          Admin
        </h1>
      </div>
      <div className="">
        <NavLink className={({ isActive }) => `w-auto p-2 rounded-lg flex items-start justify-start hover:bg-bgPrimary  text-white ${isActive ? 'bg-bgPrimary' : ''}`} to={'/admin/users'}>Foydalanuvchilar</NavLink>
      </div>



    </aside>
  )
}

export default AdminSidebar
