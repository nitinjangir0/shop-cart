import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './pages/Layout'
import Home from './pages/Home'
import Store from './pages/Store'
import Categories from './pages/Categories'
import DaynamicPage from './pages/DaynamicPage'


export default function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/store/:slug?",
          element: <Store />,
        },
        {
          path: "/Categories",
          element: <Categories />,
        },
        {
          path: "/daynamic-page/:id",
          element: <DaynamicPage />,
        },
      ]
    }
  ])


  return (
    <>

      <RouterProvider router={router} />

    </>
  )
}
