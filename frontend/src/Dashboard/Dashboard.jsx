import React from "react";
import { useState,useEffect } from "react";
import axios from 'axios'

const Dashboard = () => {

const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_BACKEND_ORIGIN}/api/booking/all-bookings`, {
        withCredentials: true,
      })
      .then((res) => {
        setBookings(res.data.data); 
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load bookings.");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_ORIGIN}/api/rooms/all-rooms`,
          { withCredentials: true }
        );
        setRooms(res.data.data)
      } catch (error) {
        console.error("Error fetching rooms:", error);
      }
    };

    fetchRooms();
  }, []);

  return (
    <div className="flex min-h-screen bg-[#0f172a] text-white">
      {/* Sidebar */}
      {/* <aside className="w-64 bg-[#1e293b] p-6 space-y-6">
        <nav className="space-y-4">
          {["Create Customer", "Bookings", " All Customers", " Available Rooms", "Logout"].map((item) => (
            <a
              key={item}
              href="#"
              className="block px-3 py-2 rounded-md hover:bg-[#334155] transition"
            >
              {item}
            </a>
          ))}
        </nav>
      </aside> */}

      {/* Main Content */}
      <main className="flex-1 p-6">
        {/* Topbar */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Card title="Total Bookings" value="324" />
          <Card title="Revenue" value="$18,920" />
          <Card title="Available Rooms" value="12" />
          <Card title="New Customers" value="58" />
        </div>

        {/* Latest Bookings */}
        <section>
      <h2 className="text-2xl font-semibold mb-4">Recent Bookings</h2>
      <div className="overflow-x-auto bg-[#1e293b] rounded-lg shadow">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="bg-[#334155] text-left text-sm uppercase tracking-wider">
              <th className="px-6 py-3">Guest</th>
              <th className="px-6 py-3">Room</th>
              <th className="px-6 py-3">Check-in</th>
              <th className="px-6 py-3">Check-out</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {loading ? (
              <tr>
                <td colSpan="5" className="px-6 py-4 text-center text-gray-400">
                  Loading...
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="5" className="px-6 py-4 text-center text-red-500">
                  {error}
                </td>
              </tr>
            ) : bookings.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-6 py-4 text-center text-gray-400">
                  No bookings found.
                </td>
              </tr>
            ) : (
              bookings.map((booking) => {
  const room = rooms.find((r) => r._id === booking.room_id); // match room by ID

  return (
    <tr key={booking._id} className="border-b border-[#334155]">
      <td className="px-6 py-4">{booking.customer_name}</td>
      <td className="px-6 py-4">{room?.room_no || "N/A"}</td>
      <td className="px-6 py-4">{booking.check_in}</td>
      <td className="px-6 py-4">{booking.check_out}</td>
      <td
        className={`px-6 py-4 ${
          room?.status === "available"
            ? "text-green-400"
            : room?.status === "booked"
            ? "text-yellow-400"
            : "text-red-400"
        }`}
      >
        {room?.status || "N/A"}
      </td>
    </tr>
  );
})
            )}
          </tbody>
        </table>
      </div>
    </section>
      </main>
    </div>
  );
};

const Card = ({ title, value }) => (
  <div className="bg-[#1e293b] p-6 rounded-lg shadow hover:shadow-xl transition">
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <p className="text-3xl font-bold">{value}</p>
  </div>
);

export default Dashboard;
