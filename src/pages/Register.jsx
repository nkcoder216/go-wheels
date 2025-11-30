import React, { useState } from 'react'
import Header from '../components/Header'
import axios from 'axios'

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [fnm, setFnm] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const submitHandler = async (e) => {

    e.preventDefault();
    const data = {
      username,
      password,
      fnm,
      email,
      city,
      phone
    }
    await axios.post("http://localhost:5500/register", data).then((res) => {
      alert(res.data.m);
    });

  }

  return (
    <div>
      <Header />
      <div className='h-screen w-full flex justify-center items-center'>
        <div className='h-140 w-200 flex'>
          <div className='bg-white rounded-2xl shadow-xl h-140 w-100 text-center border-2 border-cyan-300'>
            <h1 className="text-4xl font-extrabold text-center text-blue-600 drop-shadow-[0_0_10px_#38bdf8]">
              Register
            </h1><br /><br />
            <form method="post" onSubmit={submitHandler} >
              <input value={username} onChange={(e) => setUsername(e.target.value)} required type="text" name="username" id="" placeholder='Enter Username' className=' w-70 h-10 text-center  font-extrabold border-2 border-b-cyan-400' />
              <input value={password} onChange={(e) => setPassword(e.target.value)} required type="password" name="password" id="" placeholder='Enter Password' className='w-70 h-10 text-center  font-extrabold border-2 border-b-cyan-400 mt-5' /><br />
              <input value={fnm} onChange={(e) => setFnm(e.target.value)} required type="text" name="fnm" id="" placeholder='Enter Fullname' className=' w-70 h-10 text-center  font-extrabold border-2 border-b-cyan-400 mt-5' /><br />
              <input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" name="email" id="" placeholder='Enter Email' className=' w-70 h-10 text-center  font-extrabold border-2 border-b-cyan-400 mt-5' /><br />
              <select required name="city" value={city} onChange={(e) => setCity(e.target.value)}
                className='  w-70 h-10 text-center  font-extrabold mt-5 border-2 border-b-cyan-400'
              >
                <option value="">Choose City</option>
                <option value="surat">Surat</option>
                <option value="mumbai">Mumbai</option>
                <option value="delhi">Delhi</option>
                <option value="ahmedabad">Ahmedabad</option>
                <option value="pune">Pune</option>
              </select><br />
              <input value={phone} required onChange={(e) => setPhone(e.target.value)} type="text" name="phone" minLength={10} id="" className='  w-70 h-10 text-center  font-extrabold mt-5 border-2 border-b-cyan-400' placeholder='Enter Phone Number' /><br /><br /><br />
              <button type="submit" className="px-6 py-2 rounded-xl text-white font-semibold bg-blue-500 hover:bg-blue-600 transition duration-200 w-70 mt-5">
                Register
              </button>
            </form>
          </div>
          <div className="h-140 w-100 bg-[url('/urus.jpg')] bg-no-repeat bg-cover bg-center rounded-2xl">
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
