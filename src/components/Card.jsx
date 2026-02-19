import React from 'react';
import { Link } from 'react-router-dom';

const Card = ({ title, description, image, category, id }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden group border border-gray-100 transition-all hover:-translate-y-2">
      <div className="relative h-64 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute top-4 left-4 bg-[#1e3a8a] text-white text-[10px] font-black px-4 py-1.5 uppercase rounded-full">
          {category}
        </div>
      </div>
      
      <div className="p-8">
        <h3 className="text-[#1e3a8a] text-2xl font-black mb-4 leading-tight italic uppercase">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">{description}</p>
        
        {/* Updated Link to go to /details/ID */}
        <Link to={`/details/${id}`} className="flex items-center gap-2 text-red-600 font-black text-xs uppercase tracking-widest hover:gap-4 transition-all w-fit">
          View Details <span>→</span>
        </Link>
      </div>
    </div>
  );
};

export default Card;