import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import LogIn from './pages/LogIn/LogIn'
import Auth from './pages/Auth/Auth'

import 'bootstrap/dist/css/bootstrap.min.css';
import Signup from './pages/Signup/Signup'

import Root from './pages/Root/Root'

import Products from './pages/Products/Products'
import AddEditItem from './pages/AddEditItem/AddEditItem'
import ShowItem from './pages/ShowItem/ShowItem'

const routes = createBrowserRouter([
  {
    path: '/',
    element: <Auth />,
    children: [
      {
        path: '',
        element: <LogIn />
      },
      {
        path: 'signup',
        element: <Signup />
      },

    ]

  },
  {
    path:'/dashboard',
    element:<Root />,
    children:[
      {
        path:'',
        element:<Products />,
        
      },
       {
        path: "add",
        element: <AddEditItem />,
      },
      {
        path: "edit/:id", 
        element: <AddEditItem />,
      },
      {
        path: "items/:id",
        element: <ShowItem />,
      },
    
      { path: "favorites", element: <div>Favorites Page</div> },
      { path: "orders", element: <div>Orders Page</div> },
    ]

  }
])
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={routes} />
  </StrictMode>,
)
