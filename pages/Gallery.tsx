import React from 'react';

const images = [
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop", alt: "Fine Plating" },
  { src: "https://images.unsplash.com/photo-1514362545857-3bc16549766b?q=80&w=800&auto=format&fit=crop", alt: "Ambience Dark" },
  { src: "https://images.unsplash.com/photo-1550966871-3ed3c47e2ce2?q=80&w=800&auto=format&fit=crop", alt: "Dessert Detail" },
  { src: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=800&auto=format&fit=crop", alt: "Wine Collection" },
  { src: "https://images.unsplash.com/photo-1560624052-449f5ddf0c31?q=80&w=800&auto=format&fit=crop", alt: "Interior Design" },
  { src: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800&auto=format&fit=crop", alt: "Signature Steak" },
  { src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=800&auto=format&fit=crop", alt: "Cocktail Bar" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop", alt: "Table Setting" },
];

const Gallery: React.FC = () => {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-ivory dark:bg-darkbg text-charcoal dark:text-ivory transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
           <h1 className="font-serif text-4xl md:text-6xl mb-4">Gallery</h1>
           <p className="font-sans text-stone text-sm uppercase tracking-widest">Glimpses of Aurelian</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {images.map((img, idx) => (
            <div 
              key={idx} 
              className="group relative overflow-hidden aspect-square bg-stone-200 dark:bg-stone-800"
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-serif italic text-lg">{img.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;