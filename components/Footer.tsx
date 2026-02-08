import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  // Added leading slash to reference public folder
  const logoSrc = "/ChatGPT Image Feb 8, 2026, 05_57_42 PM.png";

  return (
    <footer className="bg-charcoal text-ivory dark:bg-black py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start space-y-8 md:space-y-0">
          
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left w-full md:w-1/3">
            <img 
               src={logoSrc} 
               alt="Aurelian Table" 
               className="h-16 w-auto mb-6 brightness-0 invert opacity-90"
             />
            <p className="font-sans text-stone text-sm leading-relaxed max-w-xs">
              Experience the pinnacle of fine dining in Ahmedabad. 
              A symphony of Indian heritage and contemporary craftsmanship.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start space-y-4 w-full md:w-1/3">
            <h4 className="font-serif text-gold text-lg mb-2">Explore</h4>
            <Link to="/menu" className="text-sm text-stone hover:text-gold transition-colors">Our Menu</Link>
            <Link to="/about" className="text-sm text-stone hover:text-gold transition-colors">Philosophy</Link>
            <Link to="/gallery" className="text-sm text-stone hover:text-gold transition-colors">Gallery</Link>
            <Link to="/contact" className="text-sm text-stone hover:text-gold transition-colors">Reservations</Link>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-start space-y-4 w-full md:w-1/3">
            <h4 className="font-serif text-gold text-lg mb-2">Visit Us</h4>
            <p className="text-sm text-stone">Sindhu Bhavan Marg, Bodakdev</p>
            <p className="text-sm text-stone">Ahmedabad, Gujarat 380054</p>
            <a href="tel:+919638808069" className="text-sm text-white hover:text-gold transition-colors mt-2 block">
              +91 9638808069
            </a>
            
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-stone hover:text-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-stone hover:text-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-stone hover:text-gold transition-colors"><Twitter size={20} /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-stone/20 mt-12 pt-8 text-center md:flex md:justify-between">
          <p className="text-xs text-stone font-sans">
            &copy; {currentYear} Aurelian Table. All rights reserved.
          </p>
          <p className="text-xs text-stone/50 font-sans mt-2 md:mt-0 italic">
            This is a demo website created for showcase purposes. Aurelian Table is an imaginary restaurant.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;