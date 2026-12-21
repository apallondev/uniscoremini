import { useState } from "react"
import AuthShell from "./AuthShell"
import { Link, useNavigate } from "react-router-dom"
import { useLoginMutation } from "../service/authApi"
import type { User } from "../features/users/types"
import { useDispatch } from "react-redux"
import { setUser } from "../features/authSlice"
import { useLazyGetUserByIdQuery } from "../service/userApi"

function Login() {
  const navigate = useNavigate()
  const [username, setUsername] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [errorText, setErrorText] = useState<string>('')
  const [login, { isLoading }] = useLoginMutation()
  const [getUserById] = useLazyGetUserByIdQuery()
  const dispatch = useDispatch()

  const handlesubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorText('')

    try {

      const res = await login({ username, password }).unwrap()
      const fullUser = await getUserById(res.id).unwrap()

      const user: User = {
        id: res.id,
        username: res.username,
        email: res.email,
        firstName: res.firstName,
        lastName: res.lastName,
        role: fullUser.role,
      }
      localStorage.setItem('token', res.accessToken)
      localStorage.setItem('user', JSON.stringify(user))



      dispatch(setUser({ token: res.accessToken, user }))

      navigate(user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard')


    }
    catch (err) {
      setErrorText("Login yoki parol noto'g'ri")
    }

  }

  return (
    <>
      <AuthShell
        pageTitle="Universitetingiz uchun ball to'plang"
        spanPage="Hisobingizga kiring va reytingda o'z o'rningizni ko'ring."
      >
        <div className="w-full min-h-screen flex flex-col items-center justify-center gap-4">

          <h1 className="text-3xl font-bold text-slate-900 mb-6">Kirish</h1>
          <form onSubmit={handlesubmit} className="w-2/4 flex flex-col gap-5 ">
            <div>
              <label className="block text-sm font-medium text-slate-700 ">
                <span>Foydalanuvchi nomi</span>
                <input
                  onChange={(e) => setUsername(e.target.value)}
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
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  type="password"
                  placeholder="Parol"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400  focus:outline-none"
                />
              </label>
            </div>
            {errorText && <p role="alert">{errorText}</p>}

            <div>
              <button type="submit" className="w-full p-3 bg-bgPrimary text-white rounded-2xl">
                {isLoading ? 'Kirilmoqda...' : 'Kirish'}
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
