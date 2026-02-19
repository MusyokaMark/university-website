import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Admissions', href: '#' },
    { name: 'Academics', href: '#' },
    { name: 'Research', href: '#' },
    { name: 'Campus Life', href: '#' },
  ];

  return (
    <nav className="w-full fixed top-0 z-50 shadow-md">
      {/* Top Utility Bar */}
      <div className="bg-[#1e3a8a] text-white py-2 px-4 md:px-10 flex justify-between items-center text-xs font-bold uppercase tracking-widest">
        <div className="flex items-center gap-4">
          <span>📞 011 826 6262</span>
          <span className="hidden sm:block">📍 Apply Online Now</span>
        </div>
        <div className="flex gap-3">
          <span className="hover:text-red-500 cursor-pointer">FB</span>
          <span className="hover:text-red-500 cursor-pointer">IG</span>
          <span className="hover:text-red-500 cursor-pointer">YT</span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-white px-4 md:px-10 py-3 flex justify-between items-center border-b-4 border-red-600">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="University Logo" className="h-10 md:h-12 w-auto" />
          <div className="flex flex-col leading-none">
            <span className="text-[#1e3a8a] font-black text-xl italic">EXCELLENCE</span>
            <span className="text-gray-600 font-bold text-[10px] tracking-[0.2em]">UNIVERSITY</span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <a key={link.name} href={link.href} className="text-[#1e3a8a] font-extrabold hover:text-red-600 transition-colors uppercase text-sm">
              {link.name}
            </a>
          ))}
          <button className="bg-red-600 text-white px-6 py-2 rounded-full font-black text-sm hover:scale-105 transition-transform shadow-lg">
            APPLY NOW
          </button>
        </div>

        {/* Hamburger */}
        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-[#1e3a8a]">
          <div className="w-6 h-1 bg-[#1e3a8a] mb-1"></div>
          <div className="w-6 h-1 bg-[#1e3a8a] mb-1"></div>
          <div className="w-6 h-1 bg-[#1e3a8a]"></div>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#1e3a8a] text-white p-6 space-y-4 animate-in slide-in-from-right">
          {links.map((link) => (
            <a key={link.name} href={link.href} className="block text-lg font-bold border-b border-blue-800 pb-2">{link.name}</a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;