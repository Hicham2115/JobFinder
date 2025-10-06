import React from "react";

function Footer() {
  return (
    <div>
      {/* Load Boxicons */}
      <script src="https://unpkg.com/boxicons@2.1.4/dist/boxicons.js"></script>
      
      <footer className="bg-slate-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            
            {/* Left Side - Logo and Copyright */}
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
              {/* Logo */}
              <div className="flex items-center space-x-2">
                <img src="logo-removebg-preview.png" alt="" className="w-30"/>
              </div>
              
              {/* Copyright */}
              <div className="text-gray-400 text-sm">
                © 2025 Jobna. Design with <span className="text-red-500">❤</span> by Hajar .
              </div>
            </div>
            
            {/* Center - Navigation Links */}
            <nav className="flex items-center space-x-8">
              <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                Home
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                How it works
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                Create a job
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                About us
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors text-sm">
                Plans
              </a>
            </nav>
            
            {/* Right Side - Social Icons and Scroll to Top */}
            <div className="flex items-center space-x-4">
              {/* Social Media Icons */}
              <div className="flex items-center space-x-3">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className='bx bxs-globe text-xl'></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className='bx bxl-linkedin-square text-xl'></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className='bx bxl-facebook-square text-xl'></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className='bx bxl-instagram text-xl'></i>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <i className='bx bxl-twitter text-xl'></i>
                </a>
              </div>
              
              {/* Scroll to Top Button */}
              <button 
                onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
                className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
              >
                <i className='bx bx-up-arrow-alt text-white text-lg'></i>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Footer;