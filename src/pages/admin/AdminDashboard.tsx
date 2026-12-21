import { useState } from "react"
import { useGetUsersQuery } from "../../service/userApi"


const LIMIT = 10
function AdminDashboard() {
  const [page, setPage] = useState<number>(1)

  const skip = (page - 1) * LIMIT

  const { data, isLoading, isError, error } = useGetUsersQuery({ limit: LIMIT, skip })

  if (isLoading) return <p className="p-8">Yuklanmoqda...</p>
  if (isError) return <p className="p-8 text-danger">Xatolik</p>
  console.log(data)

  return (
    <div>
    </div>
  )
}

export default AdminDashboard
