'use client';
import React from "react";
import Image from "next/image";
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";
import { useTheme } from "@/app/provider";

const Footer = () => {
  const { isDark } = useTheme();

  return (
    <footer className={`border-t mt-20 transition-colors duration-300 ${
      isDark 
        ? 'bg-gray-900 border-gray-700' 
        : 'bg-white border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10 transition-colors duration-300">
        {/* Logo and Description */}
        <div className="space-y-4">
          <Image 
            src="/logo.png" 
            alt="Logo" 
            width={140} 
            height={40} 
            className={isDark ? 'filter invert' : ''}
          />
          <p className={`text-sm transition-colors ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            AI-powered interview automation platform for recruiters to hire smarter and faster.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className={`font-semibold mb-4 transition-colors ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {['Features', 'How It Works', 'Pricing'].map((item) => (
              <li key={item}>
                <a 
                  href={`#${item.toLowerCase().replace(' ', '-')}`} 
                  className={`hover:text-blue-600 transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className={`font-semibold mb-4 transition-colors ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>Resources</h4>
          <ul className="space-y-2 text-sm">
            {['Documentation', 'Support', 'Terms & Privacy'].map((item) => (
              <li key={item}>
                <a 
                  href="#" 
                  className={`hover:text-blue-600 transition-colors ${
                    isDark ? 'text-gray-400' : 'text-gray-600'
                  }`}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className={`font-semibold mb-4 transition-colors ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>Contact</h4>
          <p className={`text-sm mb-1 transition-colors ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Created by Jayaraj Thamatam
          </p>
          <a
            href="mailto:jayarajthamatam123@gmail.com"
            className={`flex items-center gap-2 hover:underline text-sm transition-colors ${
              isDark 
                ? 'text-blue-400 hover:text-blue-300' 
                : 'text-blue-600 hover:text-blue-700'
            }`}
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
          {[
            { icon: FaFacebook, href: "https://facebook.com" },
            { icon: FaTwitter, href: "https://twitter.com" },
            { icon: FaLinkedin, href: "https://linkedin.com" },
            { icon: FaInstagram, href: "https://instagram.com" },
          ].map(({ icon: Icon, href }, index) => (
            <li key={index}>
              <a 
                href={href} 
                target="_blank" 
                rel="noopener noreferrer" 
                className={`transition-colors ${
                  isDark 
                    ? 'text-gray-400 hover:text-blue-400' 
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <Icon className="w-6 h-6" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer Bottom */}
      <div className={`text-center text-sm border-t py-4 transition-colors ${
        isDark 
          ? 'text-gray-500 border-gray-700' 
          : 'text-gray-400 border-gray-200'
      }`}>
        &copy; {new Date().getFullYear()} AIcruiter. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;