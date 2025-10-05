import Header from './component/Header'
import Body from './component/Body'
import About from './component/About'
import Contact from'./component/contact'
import Error from './component/Error'
import Footer from './component/Footer'
import { createBrowserRouter, Outlet } from 'react-router-dom'
import RestaurantMenu from './component/ResturantMenu'

function AppLayout() {
  return (
    <div className='app'>
      <Header/>
      <Outlet/>
      <Footer/>
    </div>            
  )
}

const appRouter = createBrowserRouter([
  {
    path: '/',
    element:<AppLayout/>,
    children:[
       {
         path:'/',
         element:<Body/>
        },

        {
          path:"/about",
          element:<About/>
        },

        {
          path:"/contact",
          element:<Contact/>
        },

        {
          path:'/restaurants/:id',
          element:<RestaurantMenu/>
        }

    ],
    errorElement:<Error/>,
  },

 
])

export default appRouter