import { useSelector } from "react-redux"
import CallToAction from "./sections/CallToAction"
import Events from "./sections/Events"
import Hero from "./sections/Hero"
import HowItWorks from "./sections/HowItWorks"
import type { Rootstate } from "@/app/store"



function Landing() {
   
      

  return (
    <main className="w-full min-h-screen flex flex-col ">
      <Hero />
      <HowItWorks />
      <Events />
      <CallToAction />
    </main>
  )
}

export default Landing
