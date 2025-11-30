import axios from 'axios';
import React, { useState, useEffect } from 'react'
import { Link } from "react-router-dom";

const Adminpanel = () => {
    // default to showing vehicles view so admin sees list by default
    const [showForm, setShowForm] = useState('showv');
    const [vname, setVname] = useState("");
    const [vid, setVid] = useState("");
    const [vtype, setVtype] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState(null);

    // vehicles table states
    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(false);

    // edit states
    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState("");
    const [editVid, setEditVid] = useState("");
    const [editType, setEditType] = useState("");
    const [editPrice, setEditPrice] = useState("");
    const [editImages, setEditImages] = useState(null);
    const [bookings, setBookings] = useState([]);
    const [users, setUsers] = useState([]);

    function logout() {
        // clear the common keys used by the app and redirect to login
        sessionStorage.removeItem("name");
        window.location.href = "/Admin";
    }
    async function addVehicle(e) {
        e.preventDefault();
        const formData = new FormData(e.target);

        try {
            const res = await axios.post("http://localhost:5100/api/vehicles", formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            alert("Added: " + res.data.vname || res.data._id);

            // reset form state on success
            setVname("");
            setVid("");
            setVtype("");
            setPrice("");
            setImage(null);
            setShowForm('showv');


            // refresh list if visible
            if (showForm === "showv") fetchVehicles();
        } catch (err) {
            console.error(err.response?.data || err.message);
        }
    }

    // fetch vehicles
    async function fetchVehicles() {
        try {
            setLoading(true);
            const res = await axios.get("http://localhost:5100/api/vehicles");
            setVehicles(res.data || []);
        } catch (err) {
            console.error(err.response?.data || err.message);
        } finally {
            setLoading(false);
        }
    }
    async function fetchBookings() {
    try {
        setLoading(true);

        const res = await axios.get("http://localhost:5100/api/bookings");

        setBookings(res.data || []);
    } catch (err) {
        console.error(err.response?.data || err.message);
    } finally {
        setLoading(false);
    }
}

    useEffect(() => {
        fetchBookings();
    }, []);

    async function fetchUsers() {
        try {
            setLoading(true);
            // backend users endpoint
            const res = await axios.get("http://localhost:5500/users");
            setUsers(res.data || []);
        } catch (err) {
            console.error(err.response?.data || err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (showForm === 'showv') fetchVehicles();
        if (showForm === 'showu') fetchUsers();
    }, [showForm]);

    async function deleteVehicle(id) {
        if (!window.confirm("Delete this vehicle?")) return;
        try {
            await axios.delete(`http://localhost:5100/api/vehicles/${id}`);
            fetchVehicles();
        } catch (err) {
            console.error(err.response?.data || err.message);
        }
    }

    function startEdit(vehicle) {
        setEditingId(vehicle._id);
        setEditName(vehicle.vname || "");
        setEditVid(vehicle.vid || "");
        setEditType(vehicle.vtype || "");
        setEditPrice(vehicle.price || "");
        setEditImages(null);
    }

    function cancelEdit() {
        setEditingId(null);
        setEditImages(null);
    }

    async function updateVehicle(e) {
        e.preventDefault();
        if (!editingId) return;
        try {
            const fd = new FormData();
            fd.append("name", editName);
            fd.append("id", editVid);
            fd.append("vtype", editType);
            fd.append("price", editPrice);
            // append files if provided
            if (editImages) {
                for (let i = 0; i < editImages.length; i++) {
                    fd.append("images", editImages[i]);
                }
            }

            const res = await axios.put(`http://localhost:5100/api/vehicles/${editingId}`, fd, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            alert("Updated: " + (res.data.vname || res.data._id));
            setEditingId(null);
            fetchVehicles();
        } catch (err) {
            console.error(err.response?.data || err.message);
        }
    }

    return (
        <div className='overflow-hidden'>
                <div className='flex space-x-15.5 items-center bg-cyan-300 overflow-hidden'>
                <img src="Wheels.png" alt="" className='w-23 h-15 bg-blue-100 p-1 rounded-full ml-20 ' />
                <div className="flex items-center gap-4">
                    <h1 className='text-3xl text-black font-bold'>hello , welcome {sessionStorage.getItem("name")} </h1>
                    
                </div>
                <div className="flex items-center gap-4 justify-end ml-auto mr-10">
                    <button  onClick={logout} className='flex justify-center items-center h-10 w-20 bg-red-600 text-white rounded-4xl'>Log-Out</button>
                    
                </div>
                <br /><br />
            </div>

            <div className='h-screen w-full flex'>
                <div className="bg-gray-400 h-screen w-75 mt-2 rounded-xl shadow-lg">
                    <button onClick={() => setShowForm('add')} className="px-6 py-3  text-white text-xl font-semibold rounded-lg hover:bg-blue-700 transition duration-300 shadow-md h-13 mt-5 w-full">Add Vehicle</button><br />
                    <button onClick={() => setShowForm('showv')} className="px-6 py-3  text-white text-xl font-semibold rounded-lg hover:bg-blue-700 transition duration-300 shadow-md h-13 mt-5 w-full">Show Vehicles</button><br />
                    <button onClick={() => setShowForm('book')} className="px-6 py-3  text-white text-xl font-semibold rounded-lg hover:bg-blue-700 transition duration-300 shadow-md h-13 mt-5 w-full">Show Bookings </button><br />
                    <button onClick={() => setShowForm('showu')} className="px-6 py-3  text-white text-xl font-semibold rounded-lg hover:bg-blue-700 transition duration-300 shadow-md h-13 mt-5 w-full">Show Users</button><br /><br /><br />

                    <Link
                        to="/explore"
                        className="px-6 py-3  text-white text-xl font-semibold rounded-lg hover:bg-blue-700 transition duration-300 shadow-md h-13 justifiy-center ml-15"
                    >
                        Explore
                    </Link>
                </div>

                <div className='h-screen w-full mt-2'>
                    
                    {showForm === 'add' && (
                        <div className='h-120 w-130 ml-90 shadow-black shadow-xl'>
                            <h1 className='text-3xl font-extrabold text-center drop-shadow-[0_0_10px_#38bdf8]'>Add Vehicle</h1>
                            <form className="space-y-5" onSubmit={addVehicle}>
                                <div>
                                    <input
                                        name="images"
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setImage(e.target.files[0])}
                                        multiple
                                        className="w-full border border-gray-300 rounded-lg p-2 mt-2"
                                    />
                                </div>

                                <div>
                                    <input
                                        type="text"
                                        name="id"
                                        placeholder='vehicle id'
                                        value={vid}
                                        required
                                        onChange={(e) => setVid(e.target.value)}
                                        className="w-full border border-gray-300 rounded-lg p-2 mt-2"
                                    />
                                </div>

                                <div>
                                    <input
                                        type="text"
                                        placeholder='vehicle name'
                                        name="name"
                                        value={vname}
                                        required
                                        onChange={(e) => setVname(e.target.value)}
                                        className="w-full border border-gray-300 rounded-lg p-2 mt-2"
                                    />
                                </div>

                                <div>
                                    <select
                                        name="vtype"
                                        value={vtype}
                                        required
                                        onChange={(e) => setVtype(e.target.value)}
                                        className="w-full border border-gray-300 rounded-lg p-2 mt-2"
                                    >
                                        <option value="">Select Category</option>
                                        <option value="car">Car</option>
                                        <option value="two-wheeler">Two-Wheeler</option>
                                        <option value="pickup">Pickup (Utility)</option>
                                        <option value="mini-bus">Mini Bus</option>
                                    </select>
                                </div>

                                <div>
                                    <input
                                        type="number"
                                        name="price"
                                        placeholder='price per day'
                                        value={price}
                                        required
                                        onChange={(e) => setPrice(e.target.value)}
                                        className="w-full border border-gray-300 rounded-lg p-2 mt-2"
                                    />
                                </div>

                                <div className="text-center">
                                    <button type="submit" className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold text-lg hover:bg-blue-700 transition shadow-md">Add Vehicle</button>
                                    <button onClick={() => setShowForm(false)} className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold text-lg hover:bg-blue-700 transition shadow-md ml-2">close</button>
                                </div>
                            </form>
                        </div>
                    )}

                    {showForm === 'showv' && (
                        <div className="mx-6 mt-4">
                            <h2 className="text-2xl font-bold mb-4">Vehicles</h2>
                            {loading ? (
                                <div>Loading...</div>
                            ) : (
                                <table className="min-w-full  border-collapse">
                                    <thead>
                                        <tr className="bg-gray-100">
                                            <th className="border px-4 py-2">Image</th>
                                            <th className="border px-4 py-2">ID</th>
                                            <th className="border px-4 py-2">Name</th>
                                            <th className="border px-4 py-2">Category</th>
                                            <th className="border px-4 py-2">Price / day</th>
                                            <th className="border px-4 py-2">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {vehicles.map(vehicle => (
                                            <React.Fragment key={vehicle._id}>
                                                <tr>
                                                    <td className="border p-2 w-40 h-20">
                                                        {(
                                                            <img src={`http://localhost:5100${vehicle.image}`} alt="thumb" className="w-full h-full object-contain" />
                                                        )
                                                        }
                                                    </td>
                                                    <td className="border px-4 py-2">{vehicle.vid}</td>
                                                    <td className="border px-4 py-2">{vehicle.vname}</td>
                                                    <td className="border px-4 py-2">{vehicle.vtype}</td>
                                                    <td className="border px-4 py-2">{vehicle.price}</td>
                                                    <td className="border px-4 py-2">
                                                        <button onClick={() => startEdit(vehicle)} className="px-3 py-1 bg-yellow-500 text-white rounded mr-2">Edit</button>
                                                        <button onClick={() => deleteVehicle(vehicle._id)} className="px-3 py-1 bg-red-600 text-white rounded">Delete</button>
                                                    </td>
                                                </tr>

                                                {editingId === vehicle._id && (
                                                    <tr>
                                                        <td colSpan={6} className="border px-4 py-2 bg-gray-50">
                                                            <form className="grid grid-cols-2 gap-2 items-center" onSubmit={updateVehicle}>
                                                                <input type="text" value={editVid} onChange={e => setEditVid(e.target.value)} className="p-2 border" />
                                                                <input type="text" value={editName} onChange={e => setEditName(e.target.value)} className="p-2 border" />
                                                                <select value={editType} onChange={e => setEditType(e.target.value)} className="p-2 border">
                                                                    <option value="">Select Category</option>
                                                                    <option value="car">Car</option>
                                                                    <option value="two-wheeler">Two-Wheeler</option>
                                                                    <option value="pickup">Pickup (Utility)</option>
                                                                    <option value="mini-bus">Mini Bus</option>
                                                                </select>
                                                                <input type="number" value={editPrice} required onChange={e => setEditPrice(e.target.value)} className="p-2 border" />
                                                                <input type="file" multiple accept="image/*" onChange={e => setEditImages(e.target.files)} className="p-2 border" />
                                                                <div className="col-span-2 text-right">
                                                                    <button type="submit" className="px-3 py-1 bg-green-600 text-white rounded mr-2">Save</button>
                                                                    <button type="button" onClick={cancelEdit} className="px-3 py-1 bg-gray-500 text-white rounded">Cancel</button>
                                                                </div>
                                                            </form>
                                                        </td>
                                                    </tr>
                                                )}
                                            </React.Fragment>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}
                    {showForm === 'book' && (
                        <div className="mx-6 mt-4">
                            <h2 className="text-2xl font-bold mb-4">Bookings</h2>
                            {loading ? (
                                <div>Loading bookings...</div>
                            ) : bookings.length === 0 ? (
                                <div className="text-gray-600">No bookings found.</div>
                            ) : (
                                <table className="min-w-full border-collapse">
                                    <thead>
                                        <tr className="bg-gray-100">
                                            <th className="border px-4 py-2">User</th>
                                            <th className="border px-4 py-2">Vehicle</th>
                                            <th className="border px-4 py-2">Days</th>
                                            <th className="border px-4 py-2">Total</th>
                                            <th className="border px-4 py-2">Pickup</th>
                                            <th className="border px-4 py-2">Booked on</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {bookings.map(b => (
                                            <tr key={b._id} className="hover:bg-gray-50">
                                                <td className="border px-4 py-2">{b.username || b.user}</td>
                                                <td className="border px-4 py-2">{b.vehicleName || (b.vehicle && b.vehicle.vname) || '—'}</td>
                                                <td className="border px-4 py-2">{b.days}</td>
                                                <td className="border px-4 py-2">₹ {b.totalPrice}</td>
                                                <td className="border px-4 py-2">{b.location}</td>
                                                <td className="border px-4 py-2">{new Date(b.createdAt).toLocaleString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}
                    {showForm === 'showu' && (
                        <div className="mx-6 mt-4">
                            <div className="flex items-center justify-between mb-3">
                                <h2 className="text-2xl font-bold">Users</h2>
                                <div className="text-gray-700">Total users: <strong>{users.length}</strong></div>
                            </div>

                            {loading ? (
                                <div>Loading users...</div>
                            ) : users.length === 0 ? (
                                <div className="text-gray-600">No users found.</div>
                            ) : (
                                <table className="min-w-full border-collapse">
                                    <thead>
                                        <tr className="bg-gray-100">
                                            <th className="border px-4 py-2">Username</th>
                                            <th className="border px-4 py-2">Name</th>
                                            <th className="border px-4 py-2">Email</th>
                                            <th className="border px-4 py-2">City</th>
                                            <th className="border px-4 py-2">Phone</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.map(u => (
                                            <tr key={u._id} className="hover:bg-gray-50">
                                                <td className="border px-4 py-2">{u.username}</td>
                                                <td className="border px-4 py-2">{u.fnm}</td>
                                                <td className="border px-4 py-2">{u.email}</td>
                                                <td className="border px-4 py-2">{u.city}</td>
                                                <td className="border px-4 py-2">{u.phone}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Adminpanel
