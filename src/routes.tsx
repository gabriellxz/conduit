import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import Home from './pages/home/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Configs from './pages/Configs'
import Profile from './pages/Profile/Profile'
import ArticleDetails from './pages/ArticleDetails/ArticleDetails'
import NotFound from './pages/NotFound'
import NewArticle from './pages/NewArticle'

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
      },
      {
        path: "/article/:slug",
        element: <ArticleDetails />
      },
      {
        path: "/newArticle",
        element: <NewArticle />
      },
      {
        path: "*",
        element: <NotFound />
      }
    ],
  }
])

export { router }