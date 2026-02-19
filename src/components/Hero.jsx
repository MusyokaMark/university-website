import React, { useState, useEffect } from 'react';

const Hero = () => {
  // 4 Different High-Quality University Images
  const carouselImages = [
    {
      url: "https://unsplash.com/photos/a-group-of-multiethnic-university-students-sitting-in-classroom-indoors-studying-XvNSYFKuDvY",
      alt: "Students walking on modern university campus"
    },
    {
      url: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1200",
      alt: "Students collaborating in a bright classroom"
    },
    {
      url: "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=1200",
      alt: "Close up of student studying in library"
    },
    {
      url: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&q=80&w=1200",
      alt: "University building exterior at sunset"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === carouselImages.length - 1 ? 0 : prev + 1));
  };

//   const prevSlide = () => {
//     setCurrentIndex((prev) => (prev === 0 ? carouselImages.length - 1 : prev - 1));
//   };
  // Auto-slide every 6 seconds for better readability
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(timer);
  }, [currentIndex]);


  return (
    <section className="relative h-screen min-h-[700px] bg-[#1e3a8a] overflow-hidden">
      
      {/* Background Image Carousel (Full Width) */}
      <div className="absolute inset-0 z-0">
        {carouselImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? "opacity-40" : "opacity-0"
            }`}
          >
            <img 
              src={img.url} 
              alt={img.alt} 
              className="w-full h-full object-cover"
            />
          </div>
        ))}
        {/* Overlay gradient to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a8a] via-[#1e3a8a]/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 h-full flex flex-col justify-center relative z-10">
        <div className="max-w-3xl">
          {/* Header Tag */}
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-red-600 text-white px-4 py-1 font-black uppercase text-xs tracking-[0.2em]">
              Established 1990
            </span>
            <div className="h-[2px] w-12 bg-white/30"></div>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-8xl font-black text-white leading-[0.9] mb-8 uppercase italic">
            Empower <br />
            <span className="text-blue-400">Your Future</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-blue-50 font-medium max-w-xl mb-10 leading-relaxed">
            Join a global community of innovators. From world-class research 
            to vibrant campus life, Excellence University provides the path to your success.
          </p>

          {/* Primary Buttons */}
          <div className="flex flex-wrap gap-4">
            <button className="bg-red-800 text-white px-10 py-4 rounded-full font-black uppercase text-sm hover:bg-red-600 hover:text-white transition-all shadow-xl hover:-translate-y-1">
              Apply For 2026
            </button>
            {/* <button className="border-2 border-white/50 text-white px-10 py-4 rounded-full font-black uppercase text-sm hover:bg-white/10 transition-all">
              View All Courses
            </button> */}
          </div>
        </div>
      </div>

      {/* Manual Slider Navigation */}
      {/* <div className="absolute bottom-24 right-6 md:right-12 z-20 flex items-center gap-4">
        <button 
          onClick={prevSlide}
          className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-[#1e3a8a] transition-all"
        >
          ❮
        </button>
        <div className="text-white font-black text-lg tabular-nums">
          0{currentIndex + 1} <span className="text-white/30 font-normal">/ 04</span>
        </div>
        <button 
          onClick={nextSlide}
          className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-[#1e3a8a] transition-all"
        >
          ❯
        </button>
      </div> */}

      {/* Red Sticky CTA - Fixed to Bottom */}
      <div className="absolute bottom-0 w-full bg-red-600 py-6 text-center cursor-pointer group hover:bg-red-700 transition-colors z-30">
        <a 
          href="tel:0118266262" 
          className="text-white font-black uppercase tracking-[0.3em] flex items-center justify-center gap-4"
        >
          <span className="text-xl">📞</span> 
          LET US CALL YOU 
          <span className="text-2xl group-hover:translate-x-3 transition-transform">→</span>
        </a>
      </div>
    </section>
  );
};

export default Hero;