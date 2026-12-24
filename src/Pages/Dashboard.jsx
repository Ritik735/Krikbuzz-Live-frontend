import { useAuth } from '../Context/AuthContext'

const Dashboard = () => {
  const {user, logout} = useAuth();


  const handleLogout = async() => {
    try {
      await logout();
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div className='min-h-screen flex justify-center items-center px-3 py-4'>
      <div className='w-full'>
        <div>
          <h1 className='text-4xl font-extrabold font-sans text-cyan-700'>{user.fullName}</h1>
          <p >{user.email}</p>
        </div>
        <button 
          onClick={handleLogout}
          className='bg-lime-700 px-3 py-4 font-bold border-0'
        >
          Log Out
        </button>
      </div>
    </div>
  )
}

export default Dashboard
