import { universities } from "@/features/users/types"

function TopUniversities() {

  const top = [...universities].sort((a, b) => b.points - a.points).slice(0, 4)

  const maxPoints = top[0].points ?? 1


  return (
    <section className="w-full bg-white  p-5 flex flex-col gap-5 rounded-2xl shadow-md">

      <h2>Top Universitetlar</h2>

      {top.map((uni, index) => {
        const percent = Math.round((uni.points / maxPoints) * 100)
        return (
          <div className="w-full flex flex-col gap-2 " key={uni.id}>
            <div className="flex items-center justify-between ">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 flex items-center justify-center bg-gray-300 rounded-full">
                  <span>{index + 1}</span>
                </div>
                <span>{uni.name}</span>
              </div>
              <span>{uni.points.toLocaleString('uz-UZ')}</span>
            </div>
            <div className="h-2 rounded-full bg-gray-300">
              <div className="h-2 rounded-full bg-bgPrimary" style={{ width: `${percent}%` }} />
            </div>
          </div>
        )
      })}
    </section >
  )
}

export default TopUniversities
