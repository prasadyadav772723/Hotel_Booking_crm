import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import AppLayout from './Components/AppLayout'
import Home from './Pages/Home'
import Login from './Pages/authPages/Login'
import Signup from './Pages/authPages/SignUp'
import Dashboard from './Dashboard/Dashboard'
import Bookings from './Dashboard/Bookings'
import Customers from './Dashboard/Customers'
import AddBooking from './Dashboard/AddBookings'
import EditBooking from './Dashboard/EditBooking'
import EditCustomer from './Dashboard/EditCustomer'
import Rooms from './Dashboard/Rooms'
import AddRoom from './Dashboard/AddRooms'
import EditRoom from './Dashboard/EditRooms'



function App() {
  return (
   <BrowserRouter>
      <Routes>
        <Route path='/' element={<AppLayout/>}>
          <Route path='/' element={<Home/>}></Route>
          <Route path='signin' element={<Login/>}></Route>
          <Route path='signup' element={<Signup/>}></Route>
          <Route path='dashboard' element={<Dashboard/>}></Route>
          <Route path='bookings' element={<Bookings/>}></Route>
          <Route path='customers' element={<Customers/>}></Route>
          <Route path='add-bookings' element={<AddBooking/>}></Route>
          <Route path='edit-booking/:id' element={<EditBooking/>}></Route>
          <Route path='update-customer/:id' element={<EditCustomer/>}></Route>
          <Route path='rooms' element={<Rooms/>}></Route>
          <Route path='add-room' element={<AddRoom/>}></Route>
          <Route path='edit-room/:id' element={<EditRoom/>}></Route>

        </Route>
        
      </Routes>

   </BrowserRouter>
  )
}

export default App