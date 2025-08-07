// src/pages/RoomsPage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const navigate = useNavigate();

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

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this room?")) {
      await axios.delete(`${import.meta.env.VITE_BACKEND_ORIGIN}/api/rooms/delete-room/${id}`, {
        withCredentials: true,
      });
      setRooms(rooms.filter((room) => room.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Rooms</h1>
        <button onClick={() => navigate("/add-room")} className="bg-blue-600 px-4 py-2 rounded">Add Room</button>
      </div>

      <div className="overflow-x-auto bg-[#1e293b] rounded-lg shadow">
        <table className="min-w-full table-auto">
          <thead className="bg-[#334155] text-sm uppercase">
            <tr>
              <th className="px-6 py-3">Room No</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Price</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => (
              <tr key={room.id} className="border-b border-[#334155]">
                <td className="px-6 py-4">{room.room_no}</td>
                <td className="px-6 py-4">{room.type}</td>
                <td className="px-6 py-4">₹{room.price}</td>
                <td className="px-6 py-4">{room.status}</td>
                <td className="px-6 py-4 text-center space-x-2">
                  <button onClick={() => navigate(`/edit-room/${room.id}`)} className="bg-green-600 px-3 py-1 rounded">Edit</button>
                  <button onClick={() => handleDelete(room.id)} className="bg-red-600 px-3 py-1 rounded">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Rooms;
