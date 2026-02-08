import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Star } from 'lucide-react';

const heroImages = [
  "https://images.unsplash.com/photo-1514362545857-3bc16549766b?q=80&w=1920&auto=format&fit=crop", // Ambience
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1920&auto=format&fit=crop", // Plating
  "https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?q=80&w=1920&auto=format&fit=crop", // Plating 2
  "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1920&auto=format&fit=crop"  // Wine
];

const Home: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen w-full">
        {heroImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0 bg-black/40 z-10"></div>
            <img 
              src={img} 
              alt={`Aurelian Table Ambience ${index + 1}`} 
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center px-4">
          <span className="text-gold uppercase tracking-[0.2em] text-sm md:text-base mb-4 animate-fade-in-up">
            Welcome to
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 drop-shadow-lg">
            Aurelian Table
          </h1>
          <p className="font-sans text-stone-200 text-lg md:text-xl max-w-lg mx-auto mb-10 font-light">
            Contemporary Fine Dining Experience
          </p>
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6">
            <Link 
              to="/menu" 
              className="px-8 py-3 bg-gold text-white font-sans text-sm tracking-widest uppercase hover:bg-white hover:text-gold transition-colors duration-300"
            >
              View Menu
            </Link>
            <Link 
              to="/contact" 
              className="px-8 py-3 border border-white text-white font-sans text-sm tracking-widest uppercase hover:bg-white hover:text-charcoal transition-colors duration-300"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy Teaser */}
      <section className="py-20 md:py-32 px-6 bg-ivory dark:bg-darkbg text-center">
        <div className="max-w-3xl mx-auto">
          <div className="w-px h-16 bg-gold mx-auto mb-8"></div>
          <h2 className="font-serif text-3xl md:text-5xl text-charcoal dark:text-ivory mb-8">
            A Symphony of Taste
          </h2>
          <p className="font-sans text-stone text-lg leading-relaxed mb-10">
            At Aurelian Table, we believe in the quiet power of exceptional ingredients. 
            Rooted in Ahmedabad, we bring a global standard of culinary craftsmanship 
            blended with the warm, aromatic heritage of India.
          </p>
          <Link to="/about" className="inline-flex items-center text-gold uppercase tracking-widest text-xs font-bold hover:text-charcoal dark:hover:text-white transition-colors">
            Read Our Story <ChevronRight size={16} className="ml-1" />
          </Link>
        </div>
      </section>

      {/* Signature Dish Highlight */}
      <section className="py-20 bg-olive dark:bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
             <img 
               src="https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=1200&auto=format&fit=crop" 
               alt="Signature Steak" 
               className="w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
             />
          </div>
          <div className="order-1 md:order-2 md:pl-12">
            <span className="text-gold uppercase tracking-widest text-xs mb-4 block">Chef's Signature</span>
            <h3 className="font-serif text-4xl mb-6">The Aurelian Experience</h3>
            <p className="font-sans text-stone-300 mb-8 leading-relaxed">
              Our tasting menu is a journey through textures and temperatures. 
              Featuring the finest locally sourced produce and imported delicacies, 
              each dish is a piece of edible art.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center text-stone-200">
                <Star size={14} className="text-gold mr-3" /> 
                Curated Wine Pairings
              </li>
              <li className="flex items-center text-stone-200">
                <Star size={14} className="text-gold mr-3" /> 
                Private Dining Available
              </li>
              <li className="flex items-center text-stone-200">
                <Star size={14} className="text-gold mr-3" /> 
                Seasonal Ingredients
              </li>
            </ul>
            <Link to="/menu" className="text-gold border-b border-gold pb-1 hover:text-white hover:border-white transition-all">
              Explore the Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="py-24 px-6 bg-ivory dark:bg-darkbg text-center">
        <h2 className="font-serif text-3xl md:text-4xl text-charcoal dark:text-ivory mb-6">
          An Unforgettable Evening Awaits
        </h2>
        <p className="text-stone mb-10 max-w-xl mx-auto">
          Due to high demand, we recommend securing your reservation at least 48 hours in advance.
        </p>
        <Link 
          to="/contact" 
          className="inline-block px-10 py-4 bg-charcoal text-white dark:bg-gold dark:text-white font-sans text-sm tracking-widest uppercase hover:opacity-90 transition-opacity"
        >
          Book Your Table
        </Link>
      </section>
    </div>
  );
};

export default Home;