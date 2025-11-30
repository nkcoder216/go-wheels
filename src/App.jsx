import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/about'
import Login from './pages/Login'
import Register from './pages/Register'
import Admin from './pages/Admin'
import Userpanel from './pages/userpanel'
import Adminpanel from './pages/Adminpanel'
import Explore from './pages/Explore'
import Bookings from './pages/Bookings'
import Contact from './pages/contact'

const App = () => {
  return (
   <Routes>
    <Route path='/' element={<Home/>}></Route>
    <Route path='/about' element={<About/>}></Route>
    <Route path='/login' element={<Login/>}></Route>
    <Route path='/register' element={<Register/>}></Route>
    <Route path='/admin' element={<Admin/>}></Route>
    <Route path='/userpanel' element={<Userpanel/>}></Route>
    <Route path='/adminpanel' element={<Adminpanel/>}></Route>
    <Route path='/explore' element={<Explore/>}></Route>
    <Route path='/bookings' element={<Bookings/>}></Route>
    <Route path='/contact' element={<Contact/>}></Route>
   </Routes>
  )
}

export default App
