import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='flex space-x-1.5 items-center justify-center bg-cyan-300 overflow-hidden'>
      <img src="Wheels.png" alt="" className='w-23 h-15 bg-blue-100 p-1 rounded-full ml-8 ' />
      <Link to="/" className='px-4 py-2 rounded-lg bg-cyan-500 text-white hover:bg-cyan-600 transition duration-200 ml-8'>Home</Link>
      <Link to="/login" className='px-4 py-2 rounded-lg bg-cyan-500 text-white hover:bg-cyan-600 transition duration-200 ml-8'>Login</Link>
      <Link to="/admin" className='px-4 py-2 rounded-lg bg-cyan-500 text-white hover:bg-cyan-600 transition duration-200 ml-8'>Admin</Link>
      <Link to="/explore" className='px-4 py-2 rounded-lg bg-cyan-500 text-white hover:bg-cyan-600 transition duration-200 ml-8'>Explore</Link>
      <Link to="/contact" className='px-4 py-2 rounded-lg bg-cyan-500 text-white hover:bg-cyan-600 transition duration-200 ml-8'>Contact Us</Link>
    </div>
  )
}

export default Header
