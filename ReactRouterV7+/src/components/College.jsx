import React from 'react'
import { Link, NavLink, Outlet } from 'react-router'
export default function College() {
  return (
    <>    
    <h1 className='text-center text-6xl'>COLLEGE</h1>
    <div className='flex justify-around mt-9'>
         <NavLink className="text-violet-600 hover:underline" to="/">home</NavLink>
        <NavLink className="text-violet-600 hover:underline" to="student">Student</NavLink>
        <NavLink className="text-violet-600 hover:underline"  to="departments">Departments</NavLink>
        <NavLink className="text-violet-600 hover:underline"  to="details">Details</NavLink>
        {/* This is outlet required for displaying the child components in nexted route */}
    </div>
     <Outlet />
    </>
  )
}
