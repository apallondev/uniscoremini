import type { ReactNode } from "react"

interface AuthProps {
    pageTitle: string,
    spanPage: string,
    children: ReactNode
}


function AuthShell({ pageTitle, spanPage, children }: AuthProps) {
    return (
        <div className="w-full min-h-screen flex">
            <div className="flex-1 w-full items-end justify-end bg-bgPrimary rounded-r-2xl p-10">
                <div className="w-full h-full flex flex-col items-start justify-end gap-4">
                    <h1 className="text-5xl font-bold text-white">{pageTitle}</h1>
                    <span className="text-gray-300 font-bold text-xl">{spanPage}</span>
                </div>
            </div>
            <div className="flex-1 w-full ">
                {children}
            </div>
        </div>
    )
}

export default AuthShell
