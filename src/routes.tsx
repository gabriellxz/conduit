import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import Home from './pages/home/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Configs from './pages/Configs'
import Profile from './pages/Profile/Profile'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />
      },
      {
        path: "/register",
        element: <Register />
      },
      {
        path: "/configs",
        element: <Configs />
      },
      {
        path: "/profile",
        element: <Profile />
      }
    ],
  },
])

export { router }