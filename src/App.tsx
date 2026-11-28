import { Outlet } from 'react-router-dom'
import Header from './components/Header'
import { Footer } from './components/Footer'
import { ToastContainer } from "react-toastify"

function App() {
  return (
    <div className='min-h-screen flex flex-col'>
      <Header />
      <main className='flex-1 pt-32.5 p-5'>
        <Outlet />
      </main>
      <Footer />

      <ToastContainer/>
    </div>
  )
}

export default App
