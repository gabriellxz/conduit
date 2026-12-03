import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import ProtectedRoute from './components/ProtectedRoute'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import('./pages/home/Home')).default }),
      },
      {
        path: "/login",
        lazy: async () => ({ Component: (await import('./pages/Login')).default })
      },
      {
        path: "/register",
        lazy: async () => ({ Component: (await import('./pages/Register')).default })
      },
      {
        path: "/article/:slug",
        lazy: async () => ({ Component: (await import('./pages/ArticleDetails/ArticleDetails')).default })
      },
      {
        path: "profile/:username",
        lazy: async () => ({ Component: (await import('./pages/Profile/Profile')).default })
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "configs",
            lazy: async () => ({ Component: (await import('./pages/Configs')).default })
          },
          {
            path: "profile",
            lazy: async () => ({ Component: (await import('./pages/Profile/Profile')).default })
          },
          {
            path: "newArticle",
            lazy: async () => ({ Component: (await import('./pages/NewArticle')).default })
          },
          {
            path: "article/:slug/edit",
            lazy: async () => ({ Component: (await import('./pages/NewArticle')).default })
          }
        ]
      },
      {
        path: "*",
        lazy: async () => ({ Component: (await import('./pages/NotFound')).default })
      }
    ],
  }
])

export { router }