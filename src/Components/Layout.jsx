import Navbar from './Navbar'
import {Outlet } from 'react-router-dom'

function Layout() {

  return (
    <div>
        
            <Navbar />
        
         <Outlet />
         <footer>This is End</footer>

        
    </div>
  )
}

export default Layout