import React from "react";
import Image from "next/image";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white border-t mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10 text-gray-600">
        {/* Logo and Description */}
        <div className="space-y-4">
          <Image src="/logo.png" alt="Logo" width={140} height={40} />
          <p className="text-sm">
            AI-powered interview automation platform for recruiters to hire smarter and faster.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-gray-900 font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#features" className="hover:text-blue-600">Features</a></li>
            <li><a href="#how-it-works" className="hover:text-blue-600">How It Works</a></li>
            <li><a href="#pricing" className="hover:text-blue-600">Pricing</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-gray-900 font-semibold mb-4">Resources</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-blue-600">Documentation</a></li>
            <li><a href="#" className="hover:text-blue-600">Support</a></li>
            <li><a href="#" className="hover:text-blue-600">Terms & Privacy</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-gray-900 font-semibold mb-4">Contact</h4>
          <p className="text-sm mb-1">Created by Jayaraj Thamatam</p>
          <a
            href="mailto:jayarajthamatam123@gmail.com"
            className="flex items-center gap-2 text-blue-600 hover:underline text-sm"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016.618 4H3.382a2 2 0 00-1.379 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            jayarajthamatam123@gmail.com
          </a>
        </div>
      </div>

      {/* Social Media Links */}
      <div className="text-center py-4">
        <ul className="flex justify-center gap-6">
          <li>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-600">
              <FaFacebook className="w-6 h-6" />
            </a>
          </li>
          <li>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-600">
              <FaTwitter className="w-6 h-6" />
            </a>
          </li>
          <li>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-600">
              <FaLinkedin className="w-6 h-6" />
            </a>
          </li>
          <li>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-blue-600">
              <FaInstagram className="w-6 h-6" />
            </a>
          </li>
        </ul>
      </div>

      {/* Footer Bottom */}
      <div className="text-center text-sm text-gray-400 border-t py-4">
        &copy; {new Date().getFullYear()} AIcruiter. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
