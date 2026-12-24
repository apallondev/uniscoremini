import type { Rootstate } from "@/app/store"
import { useUpdateUserMutation } from "@/service/userApi"
import { useState, type ChangeEvent, type FormEvent } from "react"
import { useSelector } from "react-redux"

const fields = [
  { name: "username", label: "Username", type: "text" },
  { name: "firstName", label: "Ism", type: "text" },
  { name: "lastName", label: "Familiya", type: "text" },
  { name: "email", label: "Email", type: "email" },
] as const

function UserProfile() {
  const user = useSelector((state: Rootstate) => state.auth.user)
  const [updateUser, { isLoading, isSuccess }] = useUpdateUserMutation()


  const [forms, setForms] = useState(
    {
      username: user?.username,
      firstName: user?.firstName,
      lastName: user?.lastName,
      email: user?.email
    }
  )

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setForms((prev) => ({ ...prev, [name]: value }))


  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!user) return;
    try {
      const res = await updateUser({
        id: user?.id,
        username: forms.username,
        firstName: forms.firstName,
        lastName: forms.lastName,
        email: forms.email
      }).unwrap()

    }
    catch (err) {
      alert(`${err}`)

    }


  }



  return (
    <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-4">
      {fields.map((field) => (
        <label key={field.name} className="flex flex-col gap-1 text-sm">
          {field.label}
          <input
            name={field.name}
            type={field.type}
            value={forms[field.name]}
            onChange={handleChange}
            className="rounded-md border px-3 py-2"
          />
        </label>
      ))}
      <button type="submit">{isLoading ? 'Yuklanmoqda' : 'Saqlash'}</button>
      {isSuccess && <p>Saqlandi</p>}
    </form>

  )
}

export default UserProfile
