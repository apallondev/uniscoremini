import { useNavigate } from "react-router-dom"
import LandingNav from "./LandingNav"
import TopUniversities from "./TopUniversities"



function Hero() {
    const navigate = useNavigate()

    return (
        <header className="w-full h-auto flex flex-col">
            <LandingNav />

            <div className="w-full px-10 py-15 flex ">
                <div className="flex-1 flex flex-col gap-10">
                    <div className="w-32 py-1 rounded-3xl flex items-center justify-center bg-orange-300 text-[12px] text-bgPrimary">
                        Talabalar bellashuvi
                    </div>
                    <div className="flex flex-col gap-3">
                        <h1 className="text-6xl font-bold">Universitetingiz qanchalik faol?</h1>
                        <span className="text-md font-medium text-gray-500">Savollarga javob bering, ball to'plang va universitetingizni <br /> O'zbekiston reytingida yuqoriga ko'taring.</span>
                    </div>

                    <div className="flex items-center gap-3">
                        <button onClick={() => navigate('/login')} className="w-32 border bg-bgPrimary text-white  text-md
                 rounded-4xl  py-2 cursor-pointer ">Kirish</button>
                        <button onClick={() => navigate('/login')} className="w-40  border border-bgPrimary text-bgPrimary text-md
                 rounded-4xl  py-2 cursor-pointer ">Reyting ko'rish</button>
                    </div>
                </div>




                <div className="flex-1">
                    <TopUniversities />
                </div>



            </div>





        </header>
    )
}

export default Hero
