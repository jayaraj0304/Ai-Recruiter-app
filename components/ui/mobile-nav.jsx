import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './button';

export function MobileNav({ onDashboardClick }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div className="md:hidden">
      {/* Toggle Button */}
      <button
        onClick={toggleMenu}
        className="p-2 text-gray-800 hover:text-blue-600 active:bg-gray-500 rounded-md transition-colors"
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {isOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <>
          {/* Solid background overlay (matches page) */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Menu Panel */}
          <div className="fixed top-[3.5rem] left-0 right-0 bottom-0 bg-gray-200 shadow-xl z-50">
            <nav className="flex flex-col p-4 gap-3 bg-blue-100 bg-trasparent-100">
              <a
                href="#features"
                className="px-4 py-3 text-gray-800 hover:text-blue-600 hover:bg-blue-50 rounded-lg text-lg font-medium transition-colors active:bg-blue-100"
                onClick={() => setIsOpen(false)}
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="px-4 py-3 text-gray-800 hover:text-blue-600 hover:bg-blue-50 rounded-lg text-lg font-medium transition-colors active:bg-blue-100"
                onClick={() => setIsOpen(false)}
              >
                How It Works
              </a>
              <a
                href="#pricing"
                className="px-4 py-3 text-gray-800 hover:text-blue-600 hover:bg-blue-50 rounded-lg text-lg font-medium transition-colors active:bg-blue-100"
                onClick={() => setIsOpen(false)}
              >
                Pricing
              </a>

              <Button
                onClick={() => {
                  setIsOpen(false);
                  onDashboardClick();
                }}
                className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white mt-4 py-5 text-lg font-semibold shadow-md"
              >
                Dashboard
              </Button>
            </nav>
          </div>
        </>
      )}
    </div>
  );
}
