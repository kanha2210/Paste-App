import React from 'react'
import {NavLink} from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex gap-4 flex-row justify-evenly mt-1 bg-gray-700 py-1 font-semibold text-white w-[100%]'>
      <NavLink  to={'/'}>
      <label className='text-white cursor-pointer'>Home</label>
      </NavLink>

      <NavLink to={'/pastes'}>
        <label className='text-white cursor-pointer'>Pastes</label>
      </NavLink>
    </div>
  )
}

export default Navbar
