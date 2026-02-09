import { Outlet } from 'react-router-dom'
import Navbar from './Navbar' 

function Layout() {
  return (
   <div className='flex gap-5 justify-between'>
    <Navbar />
   <div className='w-[90%]'>
    <Outlet />
   </div>
   </div>
  )
}

export default Layout;