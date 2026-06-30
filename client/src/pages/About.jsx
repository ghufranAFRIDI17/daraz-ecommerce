import React from 'react';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About Daraz.com</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Your trusted online marketplace connecting buyers and sellers across the globe.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
          <p className="text-gray-700 mb-4">
            Founded in 2024, Daraz.com started as a vision to create a seamless online shopping experience 
            that brings quality products to customers worldwide. Built using the MERN stack (MongoDB, Express, React, Node.js), 
            our platform represents the latest in web technology.
          </p>
          <p className="text-gray-700 mb-4">
            This project was developed as part of the Web Application Frameworks (CS457) course, 
            demonstrating full-stack development capabilities with modern technologies.
          </p>
          <p className="text-gray-700">
            We believe in providing an exceptional user experience through clean design, 
            intuitive navigation, and reliable service.
          </p>
        </div>
        <div className="text-center">
          <div className="bg-gradient-to-br from-daraz-orange to-orange-600 rounded-lg p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">🎆 MERN Stack Project</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold">Frontend</p>
                <p>React + Vite</p>
                <p>Tailwind CSS</p>
              </div>
              <div>
                <p className="font-semibold">Backend</p>
                <p>Node.js + Express</p>
                <p>MongoDB Atlas</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="text-center p-6">
          <div className="text-4xl mb-4">📦</div>
          <h3 className="font-bold text-lg mb-2">Quality Products</h3>
          <p className="text-gray-600">
            Carefully curated selection of products across multiple categories.
          </p>
        </div>
        <div className="text-center p-6">
          <div className="text-4xl mb-4">🚚</div>
          <h3 className="font-bold text-lg mb-2">Fast Delivery</h3>
          <p className="text-gray-600">
            Quick and reliable shipping to get your orders to you faster.
          </p>
        </div>
        <div className="text-center p-6">
          <div className="text-4xl mb-4">🛟</div>
          <h3 className="font-bold text-lg mb-2">Secure Shopping</h3>
          <p className="text-gray-600">
            Safe and secure payment processing with advanced encryption.
          </p>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Technical Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-3">Frontend Features:</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Responsive React components</li>
              <li>• Context API for state management</li>
              <li>• React Router for navigation</li>
              <li>• Tailwind CSS for styling</li>
              <li>• Axios for API communication</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3">Backend Features:</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• RESTful API with Express.js</li>
              <li>• MongoDB Atlas database</li>
              <li>• JWT authentication</li>
              <li>• CRUD operations</li>
              <li>• Error handling middleware</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;