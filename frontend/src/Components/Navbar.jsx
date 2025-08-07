import { useState } from "react";
import Cookies from "js-cookie";
import { Link } from "react-router-dom";
import axios from 'axios'
import {useNavigate} from "react-router-dom"

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const {token,id} = Cookies.get();
  console.log(token,id)
  const navigate=useNavigate()

  const navLinks = [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Bookings", href: "/bookings" },
    { label: "Rooms", href: "/rooms" },
    { label: "Customers", href: "/customers" }
  ];

  async function handleLogout() {
  try {
    const response = await axios.post(
  `${import.meta.env.VITE_BACKEND_ORIGIN}/api/auth/sign-out`,
  {},
  { withCredentials: true }
);


    if (response.status === 200) {
      Cookies.remove("token");
      Cookies.remove("id");
      navigate("/signin");
    }
  } catch (error) {
    console.error("Logout failed", error);
  }
}


  return (
    <div>
      {token ? (
        <nav className="bg-white shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
            {/* Logo */}
            <Link to='/'>
            <div className="text-2xl font-bold text-indigo-600">HotelCRM</div>
            </Link>
            

            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-gray-700 hover:text-indigo-600 text-sm font-medium"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* User Info */}
            <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600">
              <button onClick={handleLogout}>
              <a
              href="/"
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-900"
            >
              Logout
            </a>
              </button>
              
            </div>

            {/* Mobile Hamburger */}
            <div className="md:hidden">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="focus:outline-none"
              >
                <div className="space-y-1">
                  <span className="block w-6 h-0.5 bg-gray-600"></span>
                  <span className="block w-6 h-0.5 bg-gray-600"></span>
                  <span className="block w-6 h-0.5 bg-gray-600"></span>
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="md:hidden px-4 pb-4 bg-white border-t">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block py-2 text-gray-700 hover:text-indigo-600"
                >
                  {link.label}
                </a>
              ))}
              <button onClick={handleLogout}>
              <a
              href="/"
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-900"
            >
              Logout
            </a>
              </button>
            </div>
          )}
        </nav>
      ) : (
       <header className="flex justify-between items-center px-6 py-4 border-b dark:border-gray-700">
          <h1 className="text-2xl font-bold text-indigo-600">HotelCRM</h1>
          <nav className="space-x-4 text-sm">
            <Link
              to="/signup"
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
            >
              Signup
            </Link>
            <Link
              to="/signin"
              className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
            >
              Signin
            </Link>
          </nav>
        </header>
      )}
    </div>
  );
};

export default Navbar;

 