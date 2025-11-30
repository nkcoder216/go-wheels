import React from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'


const contact = () => {
    return (
        <div>
            <Header />
            <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
                <div className="max-w-4xl w-full bg-white shadow-xl rounded-2xl p-10">

                    <h1 className="text-4xl font-extrabold text-sky-600 mb-6 text-center">
                        Contact Us
                    </h1>

                    <p className="text-gray-600 text-center mb-10 text-lg">
                        For any vehicle rental support or inquiries, feel free to contact us anytime.
                    </p>

                    <div className="space-y-6 text-lg text-gray-700">

                        <div className="flex items-center gap-4">
                            <span className="text-2xl">📍</span>
                            <p>123 Auto Street, Ahmedabad, Gujarat, India</p>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="text-2xl">📞</span>
                            <p>+91 98765 43210</p>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="text-2xl">✉️</span>
                            <p>support@vehiclerental.com</p>
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="text-2xl">⏰</span>
                            <p>Working Hours: 9:00 AM – 10:00 PM (All Days)</p>
                        </div>

                    </div>

                    <div className="mt-10 text-center text-2xl flex items-center justify-center gap-6">
                        <a href="#" className="text-sky-600 hover:text-sky-700">🌐</a>
                        <a href="#" className="text-sky-600 hover:text-sky-700">📘</a>
                        <a href="#" className="text-sky-600 hover:text-sky-700">📸</a>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default contact
