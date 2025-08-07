import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const AddBooking = () => {
  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    roomType: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
    need: "",
  });

  const [message, setMessage] = useState("");
  const navigate=useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_ORIGIN}/api/booking/add-booking`,
        formData,
        { withCredentials: true }
      );
      if (response) {
        setMessage("Booking created successfully!");
        setFormData({
          customerName: "",
          email: "",
          ph_no:"",
          roomType: "",
          checkIn: "",
          checkOut: "",
          guests: 1,
          address: "",
        });
        setTimeout(()=>{
          navigate('/bookings')
          window.location.reload()
      },2000)
      }
    } catch {
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="w-full max-w-md p-6 bg-gradient-to-br from-indigo-950 to-indigo-900 text-white shadow-lg rounded-xl border border-indigo-500/30">
        <h2 className="text-2xl font-bold mb-4 text-center text-white">
          Add New Booking
        </h2>

        {message && (
          <p className="mb-4 text-center text-sm text-green-400 font-medium">
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-white/80">Customer Name</label>
            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              required
              className="w-full bg-white text-black rounded-md px-3 py-2 border border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div>
            <label className="block mb-1 text-white/80">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-white text-black rounded-md px-3 py-2 border border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
          <div>
            <label className="block mb-1 text-white/80">Phone Number</label>
            <input
              type="number"
              name="ph_no"
              value={formData.ph_no}
              onChange={handleChange}
              required
              className="w-full bg-white text-black rounded-md px-3 py-2 border border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
          <div>
            <label className="block mb-1 text-white/80">Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="address here"
              className="w-full bg-white text-black rounded-md px-3 py-2 border border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder-black/60"
            />
          </div>

          <div>
            <label className="block mb-1 text-white/80">Room Type</label>
            <select
              name="roomType"
              value={formData.roomType}
              onChange={handleChange}
              required
              className="w-full bg-white text-black rounded-md px-3 py-2 border border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="">Select Room</option>
              <option value="Single">Single</option>
              <option value="Double">Double</option>
              <option value="Suite">Suite</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block mb-1 text-white/80">Check-In</label>
              <input
                type="date"
                name="checkIn"
                value={formData.checkIn}
                onChange={handleChange}
                required
                className="w-full bg-white text-black rounded-md px-3 py-2 border border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
            <div>
              <label className="block mb-1 text-white/80">Check-Out</label>
              <input
                type="date"
                name="checkOut"
                value={formData.checkOut}
                onChange={handleChange}
                required
                className="w-full bg-white text-black rounded-md px-3 py-2 border border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
          </div>

          <div>
            <label className="block mb-1 text-white/80">Number of Guests</label>
            <input
              type="number"
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              min={1}
              required
              className="w-full bg-white text-black rounded-md px-3 py-2 border border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-md transition duration-300"
          >
            Add Booking
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBooking;
