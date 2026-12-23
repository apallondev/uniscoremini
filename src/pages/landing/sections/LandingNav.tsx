import { useNavigate } from 'react-router-dom'

function LandingNav() {
    const navigate = useNavigate()

    return (
        <>
            <nav className="w-full  px-10 py-4 border-b-2  border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <h1 className='text-2xl'>UniScore</h1>
                    <div className="flex items-center gap-3">
                    </div>
                </div>
                <div>
                    <button onClick={() => navigate('/login')} className="border bg-bgPrimary text-white  text-md
                 rounded-4xl px-6 py-1.5 cursor-pointer  ">Kirish</button>
                </div>
            </nav>
        </>
    )
}

export default LandingNav
