import {React, useState} from 'react'
import { assets } from '../assets/assets_frontend/assets'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {
    const navigate = useNavigate();

    const [showMenu, setshowMenu] = useState(false);
    const [token, settoken] = useState(true);

  return (
    <div className=' flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400'>
        <img onClick={() => navigate('/')} className='w-44 cursor-pointer' src={assets.logo} alt="Logo" />
        <ul className=' hidden md:flex gap-5 font-medium'>
            <li className='py-1 '>
                <NavLink to="/">HOME</NavLink>
                <hr className=' border-none outline-none h-0.5 bg-blue-500 w-3/5 m-auto hidden' />
            </li>
            <li className='py-1 '>
                <NavLink to="/doctors">BRAND MEDICINES</NavLink>
                <hr className=' border-none outline-none h-0.5 bg-blue-500 w-3/5 m-auto hidden' />
            </li>
            <li className='py-1 '>
                <NavLink to="/all-medicine">All-MEDICINES</NavLink>
                <hr className=' border-none outline-none h-0.5 bg-blue-500 w-3/5 m-auto hidden' />
            </li>
            <li className='py-1 '>
                <NavLink to="/about">ABOUT</NavLink>
                <hr className=' border-none outline-none h-0.5 bg-blue-500 w-3/5 m-auto hidden' />
            </li>
            <li className='py-1 '>
                <NavLink to="/contact">CONTACT</NavLink>
                <hr className=' border-none outline-none h-0.5 bg-blue-500 w-3/5 m-auto hidden' />
            </li>
        </ul>
        <div className='flex items-center gap-4'>
            {
                token ?
                <div className='flex item-center gap-2 cursor-pointer group relative'>
                   <img className='w-8 rounded-full' src={assets.profile_pic} alt="" />
                   <img className='w-2.5' src={assets.dropdown_icon} alt="" />
                   <div className='absolute top-0 right-0  text-base pt-14 font-medium text-gray-500 z-20 hidden group-hover:block'>
                       <div className=' min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
                           <p onClick={() => navigate('/my-profile')} className=' hover:text-black cursor-pointer'>My Profile</p>
                           <p onClick={() => navigate('/my-appointments')} className=' hover:text-black cursor-pointer'> My Appointments</p>
                           <p onClick={() => settoken(false)} className=' hover:text-black cursor-pointer'>Logout</p>
                       </div>
                   </div>
                </div>
                :
                <button onClick={() => navigate('/login')} className='bg-blue-500 text-white py-3 px-8 rounded-full font-light hidden md:block'>Create Account</button>
            }
            <img onClick={()=>setshowMenu(true)} className='w-6 md:hidden' src={assets.menu_icon} alt="" />
            {/* Mobile Menu */}
            <div className={`${showMenu ? 'fixed w-full' : 'h-0 w-0'} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all duration-300 ${showMenu ? "max-h-screen" : "max-h-0"}`}>
                <div className='flex items-center justify-between px-5 py-6'>
                    <img className='w-36' src={assets.logo} alt="" />
                    <img className='w-7' onClick={()=>setshowMenu(false)} src={assets.cross_icon} alt="" />
                </div>
                <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
                    <NavLink  onClick={()=>setshowMenu(false)} to="/doctors"><p className='px-4 py-2 rounded inline-block'>BRAND MEDICINES</p></NavLink>
                    <NavLink  onClick={()=>setshowMenu(false)} to="/all-medicine"><p className='px-4 py-2 rounded inline-block'>All MEDICINES</p></NavLink>
                    <NavLink  onClick={()=>setshowMenu(false)} to="/"><p className='px-4 py-2 rounded inline-block'>Home</p></NavLink>
                    <NavLink  onClick={()=>setshowMenu(false)} to="/about"><p className='px-4 py-2 rounded inline-block'>ABOUT</p></NavLink>
                    <NavLink  onClick={()=>setshowMenu(false)} to="/contact"><p className='px-4 py-2 rounded inline-block'>CONTACT</p></NavLink>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Navbar