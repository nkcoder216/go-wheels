import React from 'react'
import Header from '../components/Header'

const About = () => {
  return (
    <div class="min-h-screen bg-gray-100 flex flex-col">

   
    <Header />
  <div class="w-full bg-black  text-white py-16 px-6">
    <h1 class="text-4xl sm:text-5xl font-extrabold text-center tracking-wide">
      About Us
    </h1>
    <p class="text-center text-gray-300 mt-4 max-w-2xl mx-auto">
      We provide affordable, comfortable and fast car rental services across India.
    </p>
  </div>

 
  <div class="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12">

 
    <div>
      <h2 class="text-3xl font-bold mb-4 text-gray-800">Who We Are</h2>
      <p class="text-gray-600 leading-relaxed">
        We are a trusted online car rental platform offering a wide range of vehicles
        including hatchbacks, sedans, SUVs, and luxury cars. Whether it’s a family
        vacation, business trip, or weekend getaway — we make your journey smooth
        and hassle-free.
      </p>

      <h2 class="text-3xl font-bold mt-10 mb-4 text-gray-800">Our Mission</h2>
      <p class="text-gray-600 leading-relaxed">
        To make car renting simple, affordable, and reliable for everyone. We aim to
        bring transparency and comfort to every customer using our digital-first
        platform.
      </p>

      <h2 class="text-3xl font-bold mt-10 mb-4 text-gray-800">Why Choose Us?</h2>
      <ul class="text-gray-600 space-y-2">
        <li> Affordable pricing</li>
        <li> 24/7 customer support</li>
        <li> Wide variety of vehicles</li>
        <li> Free cancellation and easy booking</li>
        <li> Clean, sanitised and well-maintained cars</li>
      </ul>
    </div>

    
    <div class="flex justify-center items-center">
      <img
        src="car.webp"
        class="rounded-2xl shadow-lg w-full object-cover h-80"
        alt="Car Rental"
      />
    </div>

  </div>


  

  

</div>

  )
}

export default About
