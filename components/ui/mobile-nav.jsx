import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './button';

export function MobileNav({ onDashboardClick }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className="md:hidden">
      <button
        onClick={toggleMenu}
        className="p-2 text-gray-600 hover:text-blue-600"
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isOpen && (
        <div className="absolute top-16 left-0 right-0 bg-white shadow-lg z-50">
          <nav className="flex flex-col p-4 gap-4">
            <a href="#features" className="px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-md">
              Features
            </a>
            <a href="#how-it-works" className="px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-md">
              How It Works
            </a>
            <a href="#pricing" className="px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-md">
              Pricing
            </a>
            <Button onClick={onDashboardClick} className="w-full bg-blue-600 hover:bg-blue-700 text-white">
              Dashboard
            </Button>
          </nav>
        </div>
      )}
    </div>
  );
}