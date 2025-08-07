import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0f172a] text-gray-400 py-8 border-t border-gray-700">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6 text-sm">
        {/* Section 1: About */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-3">Hotel CRM</h3>
          <p>
            Manage bookings, customers, and rooms with ease. Built for modern hotel operations.
          </p>
        </div>

        {/* Section 2: Links */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/dashboard" className="hover:text-white">Dashboard</a></li>
            <li><a href="/customers" className="hover:text-white">Customers</a></li>
            <li><a href="/bookings" className="hover:text-white">Bookings</a></li>
            <li><a href="/rooms" className="hover:text-white">Rooms</a></li>
          </ul>
        </div>

        {/* Section 3: Contact & Social */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-3">Contact</h3>
          <p>Email: support@hotelcrm.com</p>
          <p>Phone: +91 9876543210</p>
          <div className="flex space-x-4 mt-4 text-lg">
            <a href="#" className="hover:text-white"><FaFacebookF /></a>
            <a href="#" className="hover:text-white"><FaInstagram /></a>
            <a href="#" className="hover:text-white"><FaTwitter /></a>
          </div>
        </div>
      </div>

      <div className="text-center mt-8 text-xs text-gray-500">
        © {new Date().getFullYear()} Hotel CRM. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
