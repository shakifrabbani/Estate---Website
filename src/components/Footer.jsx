import React from "react";
import { assets } from "../assets/assets.js";

const Footer = () => {
  return (
    <footer
      className="bg-gray-900 text-white pt-12 pb-6 px-10 sm:px-6 md:px-20 lg:px-32"
      id="Footer"
    >
      <div className="container mx-auto ">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-8 lg:mb-12">
          {/* Company Info */}
          <div className="sm:col-span-2 lg:col-span-1">
            <img
              src={assets.logo_dark}
              alt="Estate Logo"
              className="mb-4 lg:mb-6 w-32 lg:w-auto"
            />
            <p className="text-gray-400 mb-4 lg:mb-6 leading-relaxed text-sm lg:text-base">
              We are dedicated to providing exceptional real estate services,
              helping you find the perfect property that matches your dreams and
              lifestyle.
            </p>
            
          </div>

          {/* Quick Links */}
          <div className="sm:col-span-1">
            <h3 className="text-lg lg:text-xl font-semibold mb-4 lg:mb-6">
              Quick Links
            </h3>
            <ul className="space-y-2 lg:space-y-3">
              <li>
                <a
                  href="#Home"
                  className="text-gray-400 hover:text-white transition-colors text-sm lg:text-base"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#About"
                  className="text-gray-400 hover:text-white transition-colors text-sm lg:text-base"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#Projects"
                  className="text-gray-400 hover:text-white transition-colors text-sm lg:text-base"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#Contact"
                  className="text-gray-400 hover:text-white transition-colors text-sm lg:text-base"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors text-sm lg:text-base"
                >
                  Services
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="sm:col-span-1">
            <h3 className="text-lg lg:text-xl font-semibold mb-4 lg:mb-6">
              Services
            </h3>
            <ul className="space-y-2 lg:space-y-3">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors text-sm lg:text-base"
                >
                  Property Management
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors text-sm lg:text-base"
                >
                  Real Estate Investment
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors text-sm lg:text-base"
                >
                  Property Valuation
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors text-sm lg:text-base"
                >
                  Legal Consultation
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors text-sm lg:text-base"
                >
                  Mortgage Services
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-lg lg:text-xl font-semibold mb-4 lg:mb-6">
              Contact Info
            </h3>
            <div className="space-y-3 lg:space-y-4">
              <div className="flex items-start space-x-3">
                <svg
                  className="w-4 h-4 lg:w-5 lg:h-5 text-gray-400 mt-1 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <div>
                  <p className="text-gray-400 text-sm lg:text-base">
                    123 Business Street
                  </p>
                  <p className="text-gray-400 text-sm lg:text-base">
                    New York, NY 10001
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <svg
                  className="w-4 h-4 lg:w-5 lg:h-5 text-gray-400 mt-1 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <div>
                  <p className="text-gray-400 text-sm lg:text-base">
                    +1 (555) 123-4567
                  </p>
                  <p className="text-gray-400 text-sm lg:text-base">
                    +1 (555) 987-6543
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <svg
                  className="w-4 h-4 lg:w-5 lg:h-5 text-gray-400 mt-1 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <div>
                  <p className="text-gray-400 text-sm lg:text-base break-all">
                    info@estate.com
                  </p>
                  <p className="text-gray-400 text-sm lg:text-base break-all">
                    support@estate.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-6 lg:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-gray-400 text-xs lg:text-sm text-center sm:text-left">
              © 2024 Estate. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center sm:justify-end space-x-4 lg:space-x-6">
              <a
                href="#"
                className="text-gray-400 hover:text-white text-xs lg:text-sm transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white text-xs lg:text-sm transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white text-xs lg:text-sm transition-colors"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
