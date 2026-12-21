import AuthShell from "./AuthShell"
import { Link, useNavigate } from "react-router-dom"

function Login() {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate('/user/dashboard')
  }

  return (
    <>
      <AuthShell
        pageTitle="Universitetingiz uchun ball to'plang"
        spanPage="Hisobingizga kiring va reytingda o'z o'rningizni ko'ring."
      >
        <div className="w-full min-h-screen flex flex-col items-center justify-center gap-4">

          <h1 className="text-3xl font-bold text-slate-900 mb-6">Kirish</h1>
          <form className="w-2/4 flex flex-col gap-5 ">
            <div>
              <label className="block text-sm font-medium text-slate-700 ">
                <span>Foydalanuvchi nomi</span>
                <input
                  required
                  id="username"
                  type="text"
                  placeholder="Foydalanuvchi nomi"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400  focus:outline-none"
                />
              </label>
            </div>
            <div>
              <label>
                <span>Parol</span>
                <input
                  required
                  type="password"
                  placeholder="Parol"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400  focus:outline-none"
                />
              </label>
            </div>
            <div>
              <button onClick={handleClick} type="submit" className="w-full p-3 bg-bgPrimary text-white rounded-2xl">
                Kirish
              </button>
            </div>
          </form>
          <div className="">
            <span>Hisobingiz yo'qmi? <Link to={'/register'} className="text-bgPrimary font-bold text-lg">Ro'yxatdan o'tish</Link> </span>
          </div>

        </div>
      </AuthShell>
    </>
  )
}

export default Login
