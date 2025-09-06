import React from 'react'
import { assets } from '../assets/assets_frontend/assets'
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();
  const handleNavigate = (path) => {
  navigate(path);
  window.scrollTo(0, 0);
};
  return (
    <div className="md:mx-10">
      <div
        className="flex flex-col sm:grid gap-14 my-10 mt-10 text-sm"
        style={{
          gridTemplateColumns: window.innerWidth >= 640 ? '3fr 1fr 1fr' : '1fr',
        }}
      >
        {/* left section */}
        <div>
          <img className="mb-5 w-40" src={assets.logo} alt="Logo" />
          <p className="w-full md:w-2/3 text-gray-600 leading-6">
          At PharmaNauticTrade, we deliver trusted medicines with care, connecting top pharma brands directly to you. Whether for bulk or retail orders, our hassle-free delivery ensures you get quality medicines right when you need them. Experience reliability, professionalism, and health brought straight to your doorstep.
          </p>
        </div>

        {/* center section */}
        <div>
          <p className="text-xl font-medium mb-5">Company</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li onClick={() => handleNavigate('/')} className=' cursor-pointer'>Home</li>
            <li onClick={() => handleNavigate('/about')} className=' cursor-pointer'>About</li>
            <li onClick={() => handleNavigate('/contact')} className=' cursor-pointer'>Contact-us</li>
            <li onClick={()=>handleNavigate('/privacy-policy')} className=' cursor-pointer'>Privacy Policy</li>
            <li onClick={() => handleNavigate('/Carrer')} className=' cursor-pointer'>Career/Jobs</li>
          </ul>
        </div>

        {/* right section */}
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>+91 9142369705</li>
            <li>itzrishi102@gmail.com</li>
          </ul>
        </div>
      </div>

      {/* copyright */}
      <div>
        <hr />
        <p className="py-5 text-sm text-center w-full">© {new Date().getFullYear()} PharmaNauticTrade. All rights reserved.</p>
      </div>
    </div>
  )
}

export default Footer
