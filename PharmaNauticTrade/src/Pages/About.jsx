import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

const About = () => {
  return (
    <div>

      <div className='text-center text-2xl pt-10 text-[#707070]'>
        <p>ABOUT <span className='text-gray-700 font-semibold'>US</span></p>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-12'>
        <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
          <p>Welcome to PharmaNauticTrade, At PharmaNauticTrade, we connect you with top pharma brands, delivering trusted medicines with care and precision. Whether you’re placing bulk or retail orders, our seamless process ensures you receive quality medicines exactly when you need them.</p>
          <p>Driven by innovation and reliability, we continuously enhance our platform to make medicine ordering simple, efficient, and secure. From first-time orders to ongoing supply management, PharmaNauticTrade is here to support your healthcare needs every step of the way.</p>
          <b className='text-gray-800'>Our Vision</b>
          <p>Our vision is to create a smooth, dependable, and professional medicine supply experience for every customer. We aim to bridge the gap between trusted pharma brands and healthcare providers, making high-quality medicines accessible whenever and wherever they are needed.</p>
        </div>
      </div>

      <div className='text-xl my-4'>
        <p>WHY  <span className='text-gray-700 font-semibold'>CHOOSE US</span></p>
      </div>

      <div className='flex flex-col md:flex-row mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>EFFICIENCY:</b>
          <p>Streamlined medicine ordering and delivery, designed to save you time and ensure hassle-free service.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>CONVENIENCE: </b>
          <p>Order trusted medicines anytime, anywhere in <b>Bihar</b>, with quick and reliable delivery straight to your doorstep</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>TRUST:</b>
          <p >Partner with verified pharma brands and suppliers, guaranteeing high-quality medicines you can rely on.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-500 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
          <b>SUPPORT:</b>
          <p >Our dedicated team is available to assist with bulk or retail orders, ensuring a seamless experience from start to finish.</p>
        </div>
      </div>

    </div>
  )
}

export default About