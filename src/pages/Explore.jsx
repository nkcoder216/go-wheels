import React, { useEffect, useState,useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'


const Explore = () => {
  const nk = useRef(null)
  useGSAP(function () {
      gsap.from(nk.current, {
          y: 500,
          duration: 2,
          opacity: 0,
          ease: "bounce.out"
          
      })

    })
  
  const [vehicles, setVehicles] = useState([]);
  const [query, setQuery] = useState("");
  const [filterVtype, setFilterVtype] = useState("");
  const [loading, setLoading] = useState(false);

  // booking modal state
  const [selected, setSelected] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [days, setDays] = useState(1);
  const [pickup, setPickup] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchVehicles();
  }, []);

  async function fetchVehicles() {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5100/api/vehicles");
      setVehicles(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  // filtered list
  const visible = vehicles.filter(v => {
    const matchesQuery = [v.vname, v.vid, v.vtype].join(" ").toLowerCase().includes(query.toLowerCase());
    const matchesType = filterVtype ? v.vtype === filterVtype : true;
    return matchesQuery && matchesType;
  });

  function openBooking(v) {
    // check login
    const logged = sessionStorage.getItem("username");
    if (!logged) {
      const ok = window.confirm("You must be logged in to book. Go to login page?");
      if (ok) navigate("/login");
      return;
    }
    setSelected(v);
    setStartDate("");
    setDays(1);
    setPickup("");
  }

  async function submitBooking(e) {
    e.preventDefault();
    if (!selected) return;
    const user = sessionStorage.getItem("username");
    if (!user) {
      const ok = window.confirm("You must be logged in to book. Go to login page?");
      if (ok) navigate("/login");
      return;
    }

    try {
      await axios.post("http://localhost:5100/api/bookings", {
        username:user,
        vehicleId: selected._id,
        startDate,
        days,
        location: pickup
      });
      // redirect to bookings page
      navigate("/bookings");
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Failed to book: " + (err.response?.data?.error || err.message));
    }
  }

  return (
    <div className="p-6 h-100vh w-full bg-[url('/bg1.png')] bg-no-repeat bg-cover ">
      <h1 className="text-3xl font-bold mb-4 text-cyan-300 shadow-cyan-300 shadow-xl">Explore & Book vehicles</h1>

      <div className="flex gap-4 mb-6 bg-black/30 p-4 rounded  w-full">

        <input
          className="border border-cyan-300 rounded px-3 py-2 flex-1 text-blue-50"
          placeholder="Search by name, id or type (live)"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <select className="border border-b-cyan-300 rounded px-3 py-2 text-blue-50 mr-5" value={filterVtype} onChange={e => setFilterVtype(e.target.value)}>
          <option value="" className="bg-black">All categories</option>
          <option value="car" className="bg-black">Car</option>
          <option value="two-wheeler" className="bg-black">Two-Wheeler</option>
          <option value="pickup" className="bg-black">Pickup</option>
          <option value="mini-bus" className="bg-black">Mini Bus</option>
        </select>
      </div>
      

      {loading ? <div>Loading...</div> : (
        
        <div ref={nk} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-300 ml-35 ">
          {visible.map(v => (
            <div key={v._id} className="rounded p-4 flex flex-col bg-black/30 mt-5">
              <div className="h-40 w-full  mb-3 overflow-hidden rounded">
                {v.image ? (
                  <img src={`http://localhost:5100${v.image}`} alt={v.vname} className="w-full h-full object-contain"/>
                ) : <div className="h-full flex items-center justify-center text-sm text-cyan-300">No image</div>}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-blue-50 text-xl">{v.vname}</h3>
                <p className="text-sm text-blue-50">ID: {v.vid}</p>
                <p className="text-sm text-blue-50">Type: {v.vtype}</p>
                <p className="text-lg font-bold mt-2 text-blue-50" >₹ {v.price} / day</p>
              </div>
              <div className="mt-3 flex gap-2">
                <button onClick={() => openBooking(v)} className="bg-cyan-600 text-white px-3 py-2 rounded hover:bg-black transition duration-300">Book</button>
                
              </div>
            </div>
          ))}
        </div>
      )}

      {/* booking modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-md p-6">
            <h2 className="text-xl font-semibold mb-3">Book {selected.vname}</h2>
            <form onSubmit={submitBooking} className="space-y-3">
              <div>
                <label className="block text-sm">Start date</label>
                <input required type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full border px-2 py-2 rounded"/>
              </div>
              <div>
                <label className="block text-sm">Days to rent</label>
                <input required type="number" min="1" value={days} onChange={e => setDays(e.target.value)} className="w-full border px-2 py-2 rounded"/>
              </div>
              <div>
                <label className="block text-sm">Pickup location</label>
                <input required type="text" value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Pickup address or city" className="w-full border px-2 py-2 rounded"/>
              </div>

              <div className="text-right">
                <div className="text-sm mb-2">Total: ₹ {Number(days) * Number(selected.price || 0)}</div>
                <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded mr-2">Confirm</button>
                <button type="button" onClick={() => setSelected(null)} className="px-4 py-2 border rounded">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Explore;
