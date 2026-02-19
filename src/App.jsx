import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Card from './components/Card';
import Footer from './components/Footer';
import Details from './pages/Details';

// Shared data source
const universityPrograms = [
  {
    title: "Engineering & Tech",
    description: "Lead the digital revolution with our advanced robotics and AI labs.",
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=800",
    category: "STEM"
  },
  {
    title: "Business School",
    description: "Master global markets and ethical leadership in our executive suites.",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800",
    category: "Business"
  },
  {
    title: "Medical Sciences",
    description: "Practice in simulated hospitals with world-renowned medical experts.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
    category: "Health"
  }
];

const Home = () => (
  <>
    <Navbar />
    <Hero />
    <section className="py-24 px-6 container mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-[#1e3a8a] text-5xl font-black uppercase italic italic mb-4">Our Faculties</h2>
        <div className="w-24 h-2 bg-red-600 mx-auto"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {universityPrograms.map((program, index) => (
          <Card key={index} id={index} {...program} />
        ))}
      </div>
    </section>
    <Footer />
  </>
);

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details/:id" element={<Details data={universityPrograms} />} />
      </Routes>
    </Router>
  );
};

export default App;