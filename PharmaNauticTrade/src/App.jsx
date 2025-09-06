import React from 'react'
import Navbar from './Components/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Doctors from './Pages/Doctors'
import Login from './Pages/Login'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Appointment from './Pages/Appointment'
import MyAppointments from './Pages/MyAppoinment'
import MyProfile from './Pages/MyProfile'
import Footer from './Components/Footer'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Verify from './Pages/Verify'
import Career from './Pages/carrer' 
import Privacy from './Components/Privacy'
import AllMedicine from './Pages/AllMedicine'


const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <ToastContainer />
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/doctors' element={<Doctors />} />
        <Route path='/doctors/:speciality' element={<Doctors />} />
        <Route path='/login' element={<Login />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/appointment/:docId' element={<Appointment />} />
        <Route path='/my-appointments' element={<MyAppointments />} />
        <Route path='/my-profile' element={<MyProfile />} />
        <Route path='/verify' element={<Verify />} />
        <Route path='/Carrer' element={<Career />} />
        <Route path='/privacy-policy' element={<Privacy />} />
        <Route path='/all-medicine' element={<AllMedicine />} />
        <Route path='/all-medicine:id' element={<AllMedicine />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App