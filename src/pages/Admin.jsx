import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";


function Admin() {
    const [name, setName] = useState("");
    const [pass, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async () => {
        const response = await fetch("http://localhost:5000/Adminpanel", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, pass }),
        });

        const data = await response.json();
        if (data.success) {
            alert("Login successful");
            navigate("/Adminpanel"); // go to admin panel page
        } else {
            alert("Invalid username or password");
        }
    };
    return (
        <div>
            <Header />
            <div className="w-full h-screen flex justify-center items-center bg-gray-100">

                <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-sm">

                    <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
                        Admin Login
                    </h2>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Admin ID"
                        className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-400 outline-none"
                    />

                    <input
                        type="password"
                        value={pass}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-400 outline-none"
                    />

                    <button
                        onClick={() => {
                            handleLogin();
                            sessionStorage.setItem("name", name);
                        }}
                        className="w-full bg-sky-500 text-white py-2 rounded-lg font-semibold hover:bg-sky-600 transition"
                    >
                        Login
                    </button>


                </div>

            </div>

        </div>
    )
}

export default Admin
