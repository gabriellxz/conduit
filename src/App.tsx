import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './components/Header'
import { Footer } from './components/Footer'
import { ToastContainer } from "react-toastify"
import { useAuthStore } from './store/authStore'
import { useGetProfile } from './hooks/useUsers'

function App() {
  const setUser = useAuthStore((state) => state.setUser)
  const { data: user } = useGetProfile()

  useEffect(() => {
    if (user) setUser(user)
  }, [user, setUser])

  return (
    <div className='min-h-screen flex flex-col'>
      <Header />
      <main className='flex-1 p-5'>
        <Outlet />
      </main>
      <Footer />

      <ToastContainer position="bottom-center" />
    </div>
  )
}

export default App
