
import React from 'react';
import { NAV_ITEMS } from '../constants';
import { Shield } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 gap-2">
          {/* Logo Section */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="p-1.5 bg-nafdac-green rounded-lg shadow-sm">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-[#004d2c] font-extrabold text-lg leading-none tracking-tight">NAFDAC iRIMS</h1>
              <p className="text-[9px] uppercase tracking-tighter font-bold text-gray-500 mt-0.5">
                Integrated Regulatory System
              </p>
            </div>
          </div>

          {/* Desktop Navigation - xl and up (standard sizing) */}
          <nav className="hidden xl:flex items-center space-x-4 2xl:space-x-6 mx-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-gray-600 hover:text-nafdac-green text-[13px] font-bold whitespace-nowrap transition-colors py-2"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Compact Navigation - lg to xl (reduced sizing to prevent wrapping) */}
          <nav className="hidden lg:flex xl:hidden items-center space-x-2 mx-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-gray-600 hover:text-nafdac-green text-[11px] font-extrabold whitespace-nowrap transition-colors py-2"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 shrink-0 ml-auto">
            <button className="px-3 py-1.5 text-nafdac-green font-bold text-xs border border-nafdac-green rounded-md hover:bg-emerald-50 transition-colors">
              Log In
            </button>
            <button className="px-4 py-1.5 bg-nafdac-green text-white font-bold text-xs rounded-md shadow-lg shadow-green-900/10 hover:bg-[#003d22] transition-colors">
              Register
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
