import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useGetUsersQuery } from "@/service/userApi"
import { useState } from "react"

const LIMIT = 10

function AdminUser() {
    const [page, setPage] = useState<number>(1)
    const skip = (page - 1) * LIMIT
    const { data, isLoading, isError, isFetching } = useGetUsersQuery({ limit: LIMIT, skip })

    console.log(data);


    if (isError || !data) return <p>Xatolik yuz berdi</p>
    if (isLoading) return <p>Yuklanmoda</p>


    const totalPages = Math.ceil(data.total / LIMIT)
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

    const goTo = (p: number) => {
        if (p < 1 || p > totalPages) return
        setPage(p)
    }


    return (
        <main className="w-full flex flex-col gap-6 p-8">
            <h1 className="font-heading text-2xl">Foydalanuvchilar</h1>
            <div className={`rounded-2xl border border-line bg-card ${isFetching ? 'opacity-50' : ''}`}>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>Ism familiya</TableHead>
                            <TableHead>Username</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Rol</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell>{user.id}</TableCell>
                                <TableCell className="font-bold">{user.firstName} {user.lastName}</TableCell>
                                <TableCell>{user.username}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>{user.role}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>


                </Table>
            </div>
            <Pagination>
                <PaginationContent>
                    <PaginationItem>
                        <PaginationPrevious href="#"
                            onClick={(e) => { e.preventDefault(), goTo(page - 1) }}
                        />
                    </PaginationItem>
                    {pages.map((p) => (
                        <PaginationItem key={p}>
                            <PaginationLink href="#"
                                isActive={p === page}
                                onClick={(e) => { e.preventDefault(), goTo(p) }}
                            >
                                {p}
                            </PaginationLink>
                        </PaginationItem>
                    ))}
                    <PaginationItem>
                        <PaginationNext
                            href="#"
                            onClick={(e) => { e.preventDefault(); goTo(page + 1) }}
                            className={page === totalPages ? 'pointer-events-none opacity-40' : ''}
                        />
                    </PaginationItem>
                </PaginationContent>
            </Pagination>

        </main >
    )
}

export default AdminUser
