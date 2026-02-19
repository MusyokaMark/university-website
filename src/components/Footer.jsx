import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#1e3a8a] text-white pt-20 pb-10 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-blue-800 pb-12 mb-10">
        
        <div className="space-y-6">
          <img src="/logo-white.png" alt="University Logo" className="h-12" />
          <p className="text-blue-200 text-sm font-medium leading-loose">
            Excellence University is committed to providing world-class education with zero financial barriers. 
          </p>
        </div>

        <div>
          <h4 className="text-red-500 font-black uppercase text-sm mb-6 tracking-widest italic">Quick Links</h4>
          <ul className="space-y-4 text-sm font-bold">
            <li><a href="#" className="hover:text-red-500 transition-colors">Apply Online</a></li>
            <li><a href="#" className="hover:text-red-500 transition-colors">Courses & Fees</a></li>
            <li><a href="#" className="hover:text-red-500 transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-red-500 transition-colors">FAQ's</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-red-500 font-black uppercase text-sm mb-6 tracking-widest italic">Legal</h4>
          <ul className="space-y-4 text-sm font-bold">
            <li><a href="#" className="hover:text-red-500 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-red-500 transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-red-500 transition-colors">Cookie Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-red-500 font-black uppercase text-sm mb-6 tracking-widest italic">Newsletter</h4>
          <p className="text-xs mb-4 text-blue-200">Subscribe for the latest news.</p>
          <div className="flex flex-col gap-2">
            <input type="text" className="bg-blue-900 border-none p-3 rounded text-sm outline-none ring-2 ring-transparent focus:ring-red-600" placeholder="Enter Email" />
            <button className="bg-red-600 p-3 rounded font-black text-xs uppercase tracking-widest">Subscribe</button>
          </div>
        </div>
      </div>

      <div className="text-center text-blue-400 text-[10px] font-bold uppercase tracking-widest">
        © 2026 Excellence University | Built by Senior Engineering Team
      </div>
    </footer>
  );
};

export default Footer;