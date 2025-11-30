import React from 'react'
import Header from '../components/Header'

const Userpanel = () => {
const name = localStorage.getItem("username");
  return (
    <div>
      <h1>Welcome , {name}</h1>
      
    </div>
  )
}

export default Userpanel
