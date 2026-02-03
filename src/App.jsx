import { useState } from "react"

export default function App() {
  const [name, setName] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [errors, setErrors] = useState({})

  const validate = () => {
    let e = {}

    
    if (!name.trim()) {
      e.name = "Имя не должно быть пустым"
    } else if (name.length > 40) {
      e.name = "Максимум 40 символов"
    }

    
    if (password.length < 8) {
      e.password = "Минимум 8 символов"
    }

    
    if (password !== confirmPassword) {
      e.confirm = "Пароли не совпадают"
    }

    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (e) => {
    e.preventDefault()
    if (validate()) {
      alert("Успешно!")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form 
        onSubmit={submit}
        className="bg-white p-6 rounded-xl shadow-lg w-[320px] space-y-3"
      >
        <h2 className="text-xl font-bold text-center">
          Регистрация
        </h2>

        <div>
          <input
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            placeholder="Имя пользователя"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <input
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        <div>
          <input
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="password"
            placeholder="Подтвердите пароль"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
          />
          {errors.confirm && (
            <p className="text-red-500 text-sm mt-1">{errors.confirm}</p>
          )}
        </div>

        <button
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          type="submit"
        >
          Отправить
        </button>
      </form>
    </div>
  )
}
