import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditBooking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    customer_name: "",
    room_type: "",
    check_in: "",
    check_out: ""
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_BACKEND_ORIGIN}/api/booking/get-booking/${id}`, {
        withCredentials: true,
      })
      .then((res) => {
        const data = res.data.data;
        // Format date fields to YYYY-MM-DD
        data.check_in = data.check_in?.split("T")[0] || "";
        data.check_out = data.check_out?.split("T")[0] || "";
        setFormData(data);
      })
      .catch(() => {
        setMessage("Failed to load booking.");
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
     const response= await axios.put(
        `${import.meta.env.VITE_BACKEND_ORIGIN}/api/booking/update-booking/${id}`,
        formData,
        { withCredentials: true }
      );
      if(response){
        setMessage("Booking updated successfully.");
      setTimeout(() => navigate("/bookings"), 1200);
      }
      
    } catch  {
      setMessage("Failed to update booking.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center p-6">
      <div className="bg-[#1e293b] p-6 rounded-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Edit Booking</h2>
        {message && <p className="text-sm mb-4 text-yellow-400">{message}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="customer_name"
            value={formData.customer_name}
            onChange={handleChange}
            placeholder="Customer Name"
            className="w-full bg-gray-800 border border-gray-600 p-2 rounded"
            required
          />
          <select
            name="room_type"
            value={formData.room_type}
            onChange={handleChange}
            className="w-full bg-gray-800 border border-gray-600 p-2 rounded"
            required
          >
            <option value="">Select Room Type</option>
            <option value="Single">Single</option>
            <option value="Double">Double</option>
            <option value="Suite">Suite</option>
          </select>
          <input
            type="date"
            name="check_in"
            value={formData.check_in}
            onChange={handleChange}
            className="w-full bg-gray-800 border border-gray-600 p-2 rounded"
            required
          />
          <input
            type="date"
            name="check_out"
            value={formData.check_out}
            onChange={handleChange}
            className="w-full bg-gray-800 border border-gray-600 p-2 rounded"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 p-2 rounded"
          >
            Update Booking
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditBooking;
 