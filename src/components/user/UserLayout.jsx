import React from 'react'
import { Outlet } from 'react-router-dom'
import UserSidebar from './UserSidebar'

const UserLayout = () => {
  return (
    <div className='flex bg-slate-600 h-[calc(100vh-70px)]'>
      
      <UserSidebar/>
      <Outlet/>
    </div>
  )
}

export default UserLayout
