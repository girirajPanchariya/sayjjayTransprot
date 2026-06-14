import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './componet/Home'

const App = () => {

  const AppRouter = createBrowserRouter([

    {
      path: "/",
      element: <Home/>
    }
  ])

  return (
    <RouterProvider router={AppRouter} />
  )
}
 
export default App