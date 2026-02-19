import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Details = ({ data }) => {
  const { id } = useParams();
  // Find the specific program based on the ID in the URL
  const item = data[id];

  if (!item) return <div className="h-screen flex items-center justify-center font-black">PROGRAM NOT FOUND</div>;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="bg-white flex-grow pt-32 pb-20">
        <div className="container mx-auto px-6">
          <Link to="/" className="text-red-600 font-black uppercase text-sm mb-8 inline-block hover:gap-4 transition-all">
            ← Back to Programs
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Image Section */}
            <div className="overflow-hidden shadow-2xl">
              <img src={item.image} alt={item.title} className="w-full h-auto object-cover" />
            </div>

            {/* Content Section */}
            <div className="space-y-6">
              <span className="bg-[#1e3a8a] text-white px-4 py-1 font-black uppercase text-xs tracking-widest">
                {item.category}
              </span>
              <h1 className="text-5xl md:text-7xl font-black text-[#1e3a8a] uppercase italic leading-none">
                {item.title}
              </h1>
              <div className="w-20 h-2 bg-red-600"></div>
              
              <p className="text-[#1e3a8a] text-lg leading-relaxed font-medium">
                {item.description}
              </p>

              <div className="bg-gray-100 p-8 rounded-xl border-l-8 border-red-600">
                <h4 className="font-black text-[#1e3a8a] uppercase mb-2">Requirement Checklist</h4>
                <ul className="text-sm space-y-2 text-gray-500 font-bold">
                  <li>✓ Minimum GPA of 3.0</li>
                  <li>✓ Completed Application Form</li>
                  <li>✓ Academic Transcripts</li>
                </ul>
              </div>

              <button className="w-full bg-[#1e3a8a] text-white py-5 rounded-full font-black uppercase tracking-widest hover:bg-red-600 transition-colors shadow-xl">
                Apply for this Course
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Details;
