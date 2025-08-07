import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const EditCustomer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    customer_name: "",
    email: "",
    ph_no: "",
    address: "",
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_BACKEND_ORIGIN}/api/booking/get-customer/${id}`, {
        withCredentials: true,
      })
      .then((res) => setFormData(res.data.data))
      .catch(() => setMessage("Failed to load customer"));
  }, [id]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `${import.meta.env.VITE_BACKEND_ORIGIN}/api/booking/update-customer/${id}`,
        formData,
        { withCredentials: true }
      );
      setMessage("Updated successfully");
      setTimeout(() => navigate("/customers"), 1000);
    } catch {
      setMessage("Failed to update customer");
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center p-6">
      <div className="bg-[#1e293b] p-6 rounded-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Edit Customer</h2>
        {message && <p className="text-yellow-400 mb-4">{message}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="customer_name"
            value={formData.customer_name}
            onChange={handleChange}
            placeholder="Name"
            className="w-full bg-gray-800 border border-gray-600 p-2 rounded"
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full bg-gray-800 border border-gray-600 p-2 rounded"
          />
          <input
            type="text"
            name="ph_no"
            value={formData.ph_no}
            onChange={handleChange}
            placeholder="Phone Number"
            className="w-full bg-gray-800 border border-gray-600 p-2 rounded"
          />
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Address"
            className="w-full bg-gray-800 border border-gray-600 p-2 rounded"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 p-2 rounded"
          >
            Update Customer
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditCustomer;
