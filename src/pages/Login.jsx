import React, { useState } from 'react'
import Header from '../components/Header'
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { useRef } from 'react';

const Login = () => {

    const nk = useRef(null)
    useGSAP(function () {
        gsap.from(nk.current, {
            x: 500,
            duration: 2,
            rotate: 25
        }

        )
    })
    const nk1 = useRef(null)
    useGSAP(function () {
        gsap.from(nk1.current, {
            x: 500,
            duration: 2,
            rotate: 25
        }

        )
    })

    const [showForm, setShowForm] = useState(false);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();


    async function handleLogin(e) {
        e.preventDefault();
        if (!username) return alert('Please enter username');
        try {
            const res = await axios.post('http://localhost:5500/login', { username, password });
            if (res.data?.success) {
                // store username and redirect
                sessionStorage.setItem('username', username);
                navigate('/bookings');
            } else {
                alert(res.data?.message || 'Login failed');
            }
        } catch (err) {
            console.error(err.response?.data || err.message);
            alert('Login failed: ' + (err.response?.data?.message || err.message));
        }
    }

    return (
        <div className="h-200 w-full">

            <Header />

            <div ref={nk} className='h-screen w-full flex justify-center items-center'>

                <div className="border-cyan-500 border-2 p-8 rounded-2xl bg-[url('/phone.png')] bg-no-repeat bg-cover bg-center shadow-xl w-full max-w-sm h-120">

                    <img src="Wheels.png" alt="" className='w-30 h-25 bg-blue-100 p-1 ml-25 mt-20' />

                    <button
                        onClick={() => setShowForm(true)}
                        className='bg-cyan-400 hover:bg-blue-700 transition duration-200 text-black bold border-2 border-b-black rounded-2xl w-20 mt-30 ml-30'
                    >
                        Login
                    </button>
                </div>

                {showForm && (
                    <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm h-120 ml-5 border-2 border-cyan-500">
                        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
                            Login to GoWheels
                        </h2>

                        <form className="space-y-4" onSubmit={handleLogin}>
                            <div>
                                <label className="text-gray-700 font-medium">Username</label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                    placeholder="Enter your username"
                                />
                            </div>

                            <div>
                                <label className="text-gray-700 font-medium">Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full mt-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                    placeholder="Enter your password"
                                />
                            </div>

                            <button type="submit" className="w-full bg-cyan-600 text-white py-2 rounded-lg font-semibold hover:bg-cyan-700 transition">
                                Login
                            </button>
                        </form>

                        {/* login handler using backend */}


                        <p className="text-center text-sm text-gray-600 mt-4">
                            Don't have an account?{" "}
                            <a href="/register" className="text-cyan-600 font-medium hover:underline">
                                Sign up
                            </a>
                        </p>
                    </div>
                )}
            </div>

        </div>
    )
}

export default Login
