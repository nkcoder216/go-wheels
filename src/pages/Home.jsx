import React, { useRef } from 'react'
import Header from '../components/Header'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'

const Home = () => {
    const imageDivRef = useRef(null)
    useGSAP(function(){
        gsap.from(imageDivRef.current,{
            x:500,
            duration:3,
        }

        )
    })
    const div = useRef(null)
    useGSAP(function(){
        gsap.from(div.current,{
            y:500,
            duration:3,
        }

        )
    })
    function handleClick() {
        window.location.href = '/about';
    }

    return (
       <div class="h-200 w-full bg-no-repeat bg-cover bg-center">
            <Header />
                <div ref={imageDivRef} className="h-90 w-full bg-[url('/nk.jpg')] bg-no-repeat bg-center bg-[length:100%_auto]">
                    <div className="h-full w-full border-2 border-cyan-300">
                        <div className='items-end  justify-end ml-280'>
                        <h1 className='font-bold text-[rgb(225,225,226)] text-5xl mx-auto text-left mt-10 ml-8'>Rent a Vehicle</h1>
                        <h1 className='font-bold text-[rgb(225,225,226)] text-3xl mx-auto text-left mt-2 ml-8'>Start  Driving</h1>
                        <h1 className='font-bold text-[rgb(246,247,250)] text-2xl mx-auto text-left mt-10 ml-8'>
                            Get Your Dream Vehicle , Your Journey Our Wheels . <br /><br />
                            
                        </h1><br />
                        <button  onClick={handleClick} className='bg-blue-600 bold text-blue-100 text-2xl ml-8 border-amber-300 rounded-2xl border-4 hover:bg-gray-900'>About Us</button>
                        </div>
                    </div>
                </div>
                <div className='h-fit w-full justify-center flex items-center'>
                    <h1 className='bg-blue-50 shadow-xl shadow-black font-thin text-3xl ml-2 h-12 w-18 items-center flex justify-center'>SUV</h1>
                    <h1 className='bg-blue-50 shadow-xl shadow-black font-thin text-3xl ml-2 h-12 w-24 items-center flex justify-center'>Pickup</h1>
                    <h1 className='bg-blue-50 shadow-xl shadow-black font-thin text-3xl ml-2 h-12 w-18 items-center flex justify-center'>Vans</h1>
                    <h1 className='bg-blue-50 shadow-xl shadow-black font-thin text-3xl ml-2 h-12 w-18 items-center flex justify-center'>Bike</h1>

                </div>
                <h1  className='font-bold text-3xl flex justify-center items-center mt-3'>Why Choose Us ?</h1>
                <div ref={div} className='flex justify-center item h-45 w-full'>
                    <div className="h-40 w-60 bg-[url('/book.png')] bg-cover bg-no-repeat bg-center ml-10"><h1 className='mt-40 ml-15'>Fast Booking</h1></div>
                    <div className="h-40 w-60 bg-[url('/tr.png')] bg-cover bg-no-repeat bg-center ml-10"><h1 className='mt-40 ml-10'>Trustead & Reliable Service</h1></div>
                    <div className="h-40 w-60 bg-[url('/wd.jpg')] bg-cover bg-no-repeat bg-center ml-10"><h1 className='mt-40 ml-10'>Wide Selection of Vehicles</h1></div>

                </div>
        
        </div>
    )
}

export default Home
