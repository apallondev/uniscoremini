
import { howWorks } from "@/features/users/types"



function HowItWorks() {





  return (
    <section className="flex flex-col gap-12 px-10 py-15">
      <h2 className="text-3xl">Qanday ishlaydi</h2>
      <div className="w-full flex items-center gap-6 ">
        {
          howWorks.map((i, index) => {
            return (
              <div className="w-full h-50 bg-white rounded-2xl p-6 flex flex-col gap-3" key={i.id}>
                <h2 className="text-3xl text-bgPrimary">
                  0{index + 1}
                </h2>
                <h4>{i.title}</h4>
                <span className="text-lg text-gray-400">{i.descp}</span>
              </div>
            )
          })
        }
      </div>
    </section>
  )
}

export default HowItWorks
