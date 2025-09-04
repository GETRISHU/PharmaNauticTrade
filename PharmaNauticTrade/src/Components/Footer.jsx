import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

const Footer = () => {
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
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </p>
        </div>

        {/* center section */}
        <div>
          <p className="text-xl font-medium mb-5">Company</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>Home</li>
            <li>About</li>
            <li>Contact-us</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* right section */}
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>+91 9142369705</li>
            <li>info@company.com</li>
          </ul>
        </div>
      </div>

      {/* copyright */}
      <div>
        <hr />
        <p className="py-5 text-sm text-center w-full">© 2023 PharmaNauticTrade. All rights reserved.</p>
      </div>
    </div>
  )
}

export default Footer
