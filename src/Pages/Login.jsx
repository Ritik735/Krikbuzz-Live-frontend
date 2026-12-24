import { useState } from 'react'
import { useAuth } from '../Context/AuthContext'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const { login } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: "",
    password: ""
  })

  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
    console.log(form);

  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setErrorMsg("")

    try {
      await login(form);
      navigate("/dashboard")
    } catch (error) {
      console.log("Error from handleSubmit in Login: ", error.response.data);
      console.log("error.response.data.message: ", error.response.data.message);

      setErrorMsg(error.response.data.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center  px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 sm:p-10">

        {/* Header */}
        <div className="text-center mb-8">

          <h1 className="text-3xl font-bold text-gray-900">
            Welcome Back
          </h1>

          <p className="text-gray-500 mt-2">
            Sign in to continue to your account
          </p>

        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@gmail.com"
              required
              className={`w-full px-4 py-3 border  rounded-lg outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100 ${errorMsg ? "border-red-500 focus:border-red-600" : "border-gray-300 focus:border-blue-600"}`}
            />
            {errorMsg && (<p className='text-red-500'>{errorMsg}</p>)}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className={`w-full px-4 py-3 border  rounded-lg outline-none transition focus:ring-2 focus:ring-blue-100 ${errorMsg ? "border-red-500 focus:border-red-600 " : "border-gray-300 focus:border-blue-600 "}`}
            />
          </div>

          {/* Submit Button */}
          <button
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 disabled:bg-blue-400 disabled:cursor-not-allowed"
            type="submit"
            disabled={loading}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

        </form>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          Don't have an account?
          <a
            href="/register"
            className="text-blue-600 font-semibold hover:text-blue-800 ml-1"
          >
            Create Account
          </a>
        </div>

      </div>
    </div>
  )
}

export default Login
