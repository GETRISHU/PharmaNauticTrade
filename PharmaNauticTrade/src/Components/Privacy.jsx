import React from 'react'

const Privacy = () => {
  return (
     <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-md mt-10">
      <h1 className="text-3xl font-bold text-blue-500 mb-6 text-center">
        Privacy Policy
      </h1>

      <p className="mb-4 text-gray-700">
        At <span className="font-semibold">PharmaNauticTrade</span>, your privacy is very important to us. This Privacy Policy explains how we collect, use, and protect your personal information when you use our website.
      </p>

      <h2 className="text-2xl font-semibold text-blue-500 mb-3 mt-6">1. Information Collection</h2>
      <p className="text-gray-700 mb-4">
        We may collect personal information such as your name, email address, phone number, and any other details you provide while contacting us or subscribing to our services.
      </p>

      <h2 className="text-2xl font-semibold text-blue-500 mb-3 mt-6">2. Use of Information</h2>
      <p className="text-gray-700 mb-4">
        Your information is used to improve our services, respond to inquiries, process transactions, and send important updates about PharmaNauticTrade.
      </p>

      <h2 className="text-2xl font-semibold text-blue-500 mb-3 mt-6">3. Data Protection</h2>
      <p className="text-gray-700 mb-4">
        We implement appropriate security measures to protect your personal data from unauthorized access, alteration, disclosure, or destruction.
      </p>

      <h2 className="text-2xl font-semibold text-blue-500 mb-3 mt-6">4. Third-Party Services</h2>
      <p className="text-gray-700 mb-4">
        We do not sell your personal information. However, we may share data with trusted third-party partners for services like analytics, payment processing, or marketing, all under strict confidentiality.
      </p>

      <h2 className="text-2xl font-semibold text-blue-500 mb-3 mt-6">5. Cookies</h2>
      <p className="text-gray-700 mb-4">
        We use cookies to enhance your browsing experience. You can manage cookie preferences through your browser settings.
      </p>

      <h2 className="text-2xl font-semibold text-blue-500 mb-3 mt-6">6. Contact Us</h2>
      <p className="text-gray-700 mb-4">
        If you have any questions about this Privacy Policy, please contact us at 
        <span className="text-blue-500 font-semibold"> itzrishi102@gmail.com</span>.
      </p>

      <p className="text-gray-500 text-sm mt-6 text-center">
        © {new Date().getFullYear()} PharmaNauticTrade. All rights reserved.
      </p>
    </div>
  )
}

export default Privacy