import React from 'react'

const Home = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-white">
      {/* Navbar */}
     

      {/* Hero */}
      <section className="px-6 py-16 text-center bg-gray-50 dark:bg-gray-800">
        <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
          Simplify Hotel Management
        </h2>
        <p className="max-w-xl mx-auto text-gray-600 dark:text-gray-300 mb-6">
          Manage bookings, rooms, customers, and more — all in one powerful CRM dashboard for hotels and resorts.
        </p>
        {/* <a
          href="/dashboard"
          className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-indigo-700"
        >
          Go to Dashboard
        </a> */}
      </section>

      {/* Features */}
      <section id="features" className="px-6 py-16 max-w-6xl mx-auto">
        <h3 className="text-2xl font-bold text-center mb-10">Powerful Features</h3>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 text-center">
          {[
            { title: "Smart Bookings", desc: "Manage all your reservations in one place with real-time updates." },
            { title: "Room Inventory", desc: "Track room availability, types, pricing, and maintenance status." },
            { title: "Customer Profiles", desc: "View and manage guest details, history, and preferences." },
            { title: "Availability Calendar", desc: "Visualize occupancy with an interactive booking calendar." },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow border dark:border-gray-700"
            >
              <h4 className="text-lg font-semibold text-indigo-600 mb-2">{item.title}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why" className="px-6 py-16 bg-indigo-50 dark:bg-indigo-900 text-center">
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Why Choose HotelCRM?</h3>
        <p className="max-w-3xl mx-auto text-gray-700 dark:text-gray-300 mb-8">
          Designed specifically for hotel owners and managers, HotelCRM automates and simplifies daily operations so you can focus on delivering top-notch hospitality.
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-full md:w-1/3 shadow">
            <h5 className="font-semibold text-indigo-600 mb-2">100% Secure</h5>
            <p className="text-sm text-gray-600 dark:text-gray-300">All your data is encrypted and backed up regularly.</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-full md:w-1/3 shadow">
            <h5 className="font-semibold text-indigo-600 mb-2">User-Friendly</h5>
            <p className="text-sm text-gray-600 dark:text-gray-300">Minimal interface, fast navigation, and zero learning curve.</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-full md:w-1/3 shadow">
            <h5 className="font-semibold text-indigo-600 mb-2">24/7 Support</h5>
            <p className="text-sm text-gray-600 dark:text-gray-300">We’re here to help whenever you need us.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 border-t dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400">
        &copy; {new Date().getFullYear()} HotelCRM. All rights reserved.
      </footer>
    </div>
  );
};




export default Home;


