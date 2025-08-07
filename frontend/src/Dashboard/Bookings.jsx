import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  async function handleDelete(id) {

    const response=await axios.delete(`${import.meta.env.VITE_BACKEND_ORIGIN}/api/booking/delete-booking/${id}`)
    if(response){
      fetchBookings()
    }
    
  }

  const fetchBookings = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_ORIGIN}/api/booking/all-bookings`,
        { withCredentials: true }
      );
      setBookings(response?.data?.data);

    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Bookings</h1>
        <Link to="/add-bookings">
          <button className="bg-blue-600 hover:bg-blue-700 transition px-4 py-2 rounded">
            + Add Booking
          </button>
        </Link>
      </div>

      <div className="overflow-x-auto bg-[#1e293b] rounded-lg shadow">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="bg-[#334155] text-left text-sm uppercase tracking-wider">
              <th className="px-6 py-3">Guest</th>
              <th className="px-6 py-3">Room</th>
              <th className="px-6 py-3">Check-In</th>
              <th className="px-6 py-3">Check-Out</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {loading ? (
              <tr>
                <td colSpan="6" className="px-6 py-4 text-center text-gray-400">
                  Loading bookings...
                </td>
              </tr>
            ) : bookings.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-4 text-center text-gray-400">
                  No bookings found.
                </td>
              </tr>
            ) : (
              bookings.map((booking) => (
                <tr key={booking._id} className="border-b border-[#334155]">
                  <td className="px-6 py-4">{booking.customer_name}</td>
                  <td className="px-6 py-4">{booking.room_type}</td>
                  <td className="px-6 py-4">{booking.check_in}</td>
                  <td className="px-6 py-4">{booking.check_out}</td>
                  <td className="px-6 py-4 text-center space-x-2">
                    <Link to={`/edit-booking/${booking.id}`} >
                    <button className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded">
                      Edit
                    </button>
                    </Link>
                    <button onClick={()=>{
                      handleDelete(booking.id)
                    }} className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Bookings;
