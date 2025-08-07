// src/pages/EditRoom.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditRoom = () => {
  const [room, setRoom] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

 useEffect(() => {
  const fetchRoom = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_ORIGIN}/api/rooms/get-room/${id}`,
        { withCredentials: true }
      );
      setRoom(res.data.data); 
    } catch (error) {
      console.error("Error fetching room:", error);
    }
  };

  fetchRoom();
}, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    await axios.put(`${import.meta.env.VITE_BACKEND_ORIGIN}/api/rooms/update-room/${id}`, room, { withCredentials: true });
    navigate("/rooms");
  };

  if (!room) return <div className="text-white p-6">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-6">
      <h1 className="text-3xl font-bold mb-6">Edit Room</h1>
      <form onSubmit={handleUpdate} className="max-w-lg bg-[#1e293b] p-6 rounded-lg space-y-4">
        <input required value={room.room_no} className="w-full p-2 rounded bg-[#0f172a]"
          onChange={(e) => setRoom({ ...room, room_no: e.target.value })} />
        <input required value={room.type} className="w-full p-2 rounded bg-[#0f172a]"
          onChange={(e) => setRoom({ ...room, type: e.target.value })} />
        <input required type="number" value={room.price} className="w-full p-2 rounded bg-[#0f172a]"
          onChange={(e) => setRoom({ ...room, price: e.target.value })} />
        <select value={room.status} className="w-full p-2 rounded bg-[#0f172a]"
          onChange={(e) => setRoom({ ...room, status: e.target.value })}>
          <option value="available">Available</option>
          <option value="booked">Booked</option>
        </select>
        <button className="bg-green-600 px-4 py-2 rounded" type="submit">Update Room</button>
      </form>
    </div>
  );
};

export default EditRoom;
