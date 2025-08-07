// src/pages/AddRoom.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddRoom = () => {
  const [room, setRoom] = useState({ room_no: "", type: "", price: "", status: "available" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
   const res= await axios.post(`${import.meta.env.VITE_BACKEND_ORIGIN}/api/rooms/add-room`, room, { withCredentials: true });
    console.log(res)
    navigate("/rooms");
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-6">
      <h1 className="text-3xl font-bold mb-6">Add Room</h1>
      <form onSubmit={handleSubmit} className="max-w-lg bg-[#1e293b] p-6 rounded-lg space-y-4">
        <input required placeholder="Room Number" className="w-full p-2 rounded bg-[#0f172a]" value={room.room_no}
          onChange={(e) => setRoom({ ...room, room_no: e.target.value })} />
        <input required placeholder="Room Type" className="w-full p-2 rounded bg-[#0f172a]" value={room.type}
          onChange={(e) => setRoom({ ...room, type: e.target.value })} />
        <input required type="number" placeholder="Price Per Night" className="w-full p-2 rounded bg-[#0f172a]" value={room.price}
          onChange={(e) => setRoom({ ...room, price: e.target.value })} />
        <select className="w-full p-2 rounded bg-[#0f172a]" value={room.status}
          onChange={(e) => setRoom({ ...room, status: e.target.value })}>
          <option value="available">Available</option>
          <option value="booked">Booked</option>
        </select>
        <button className="bg-blue-600 px-4 py-2 rounded" type="submit">Add Room</button>
      </form>
    </div>
  );
};

export default AddRoom;
    