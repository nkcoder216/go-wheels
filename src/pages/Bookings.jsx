import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

const Bookings = () => {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const navigate = useNavigate();

  function logout() {
    // clear the common keys used by the app and redirect to login
    sessionStorage.removeItem("username");
    setUser(null);
    navigate("/login");
  }

  useEffect(() => {
    const u = sessionStorage.getItem("username");
    if (!u) {
      const ok = window.confirm("Login required to view your bookings. Go to login?");
      if (ok) navigate("/login");
      return;
    }
    setUser(u);
    fetchBookings(u);
  }, []);

  async function fetchBookings(username) {
    try {
      setLoading(true);
      // backend expects query param 'username'
      const res = await axios.get("http://localhost:5100/api/bookings", { params: { username } });
      setBookings(res.data || []);
    } catch (err) {
      console.error(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  }

  async function viewBooking(id) {
    try {
      setDetailLoading(true);
      const res = await axios.get(`http://localhost:5100/api/bookings/${id}`);
      setSelectedBooking(res.data || null);
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Failed to load booking details");
    } finally {
      setDetailLoading(false);
    }
  }

  function closeBookingDetail() {
    setSelectedBooking(null);
  }

  // cancel booking (user or admin). e is the click event so we can stop propagation.
  async function cancelBooking(e, bookingId, isAdmin = false) {
    e.stopPropagation && e.stopPropagation();
    const ok = window.confirm('Cancel this booking? This action cannot be undone.');
    if (!ok) return;

    try {
      const username = !isAdmin ? sessionStorage.getItem('username') : undefined;
      await axios.delete(`http://localhost:5100/api/bookings/${bookingId}`, { params: username ? { username } : {} });

      // remove booking from UI
      setBookings(prev => prev.filter(x => x._id !== bookingId));

      // close details modal if it's the same booking
      if (selectedBooking && selectedBooking._id === bookingId) setSelectedBooking(null);
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert('Failed to cancel booking: ' + (err.response?.data?.error || err.message));
    }
  }

  const upcoming = bookings
    .filter(b => new Date(b.startDate) >= new Date())
    .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))[0];

  return (
    <div className="p-6">
      <Header />
      <div className="w-screen mx-auto bg-white shadow rounded-lg overflow-hidden">
        <div className="flex">
          {/* Left - user panel */}
          <aside className="w-72 bg-cyan-700 text-white p-6">
            <div className="flex flex-col items-center">
             
              <h2 className="mt-4 font-semibold text-xl">{user}</h2>
            

              <div className="w-full mt-6 bg-white/10 rounded-lg p-4">
                <div className="text-xs uppercase text-white/80">Total bookings</div>
                <div className="text-2xl font-bold mt-1">{bookings.length}</div>
              </div>

              <div className="w-full mt-6 space-y-2">
                <button onClick={() => navigate("/explore")} className="w-full bg-white text-cyan-700 py-2 rounded-lg font-semibold">Explore Vehicles</button>
                <button onClick={logout} className="w-full mt-2 border border-white/30 text-white py-2 rounded-lg">Log out</button>
              </div>
            </div>

           
          </aside>

          {/* Right - booking list */}
          <main className="flex-1 p-6 mr-5">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold">My Bookings</h1>
              <div className="text-sm text-gray-500">{loading ? "Loading..." : `${bookings.length} bookings`}</div>
            </div>

            {loading ? (
              <div className="text-center py-8">Loading bookings…</div>
            ) : bookings.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No bookings yet — go to <button onClick={() => navigate("/explore")} className="text-cyan-600 underline">Explore</button> to book.
              </div>
            ) : (
              <div className="grid gap-4">
                {bookings.map(b => (
                  <div key={b._id} onClick={() => viewBooking(b._id)} className="flex items-center gap-4 border rounded-lg p-4 shadow-sm cursor-pointer hover:shadow-md transition">
                    <div className="w-28 h-20 bg-gray-100 rounded overflow-hidden shrink-0">
                      <img
                        src={(b.vehicle && b.vehicle.image) ? `http://localhost:5100${b.vehicle.image}` : "/fallback.png"}
                        alt={b.vehicleName}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-semibold text-lg">{b.vehicleName}</div>
                          <div className="text-sm text-gray-500 mt-1">Pickup: {b.location}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-600">Booked on</div>
                          <div className="text-xs text-gray-400">{new Date(b.createdAt).toLocaleString()}</div>
                        </div>
                      </div>

                      <div className="mt-3 flex gap-4 text-sm text-gray-600">
                        <div><strong>Days:</strong> {b.days}</div>
                        <div><strong>Total:</strong> ₹ {b.totalPrice}</div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <div className="flex flex-col items-end gap-2">
                        <button onClick={(e) => cancelBooking(e, b._id, false)} className="px-3 py-1 border rounded text-sm bg-red-50 text-red-600">Cancel</button>
                      </div>
                      <div className="text-xs text-gray-400">{b.username || b.user}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
              
              
          </main>
        </div>
      </div>
    </div>
  );
};

export default Bookings;