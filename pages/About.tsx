import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-ivory dark:bg-darkbg text-charcoal dark:text-ivory transition-colors duration-300">
      {/* Hero Image */}
      <div className="w-full h-[40vh] md:h-[50vh] overflow-hidden relative mb-16">
        <img 
          src="https://images.unsplash.com/photo-1577106263724-2c8e03bfe9f4?q=80&w=1920&auto=format&fit=crop" 
          alt="Chef Plating" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <h1 className="font-serif text-5xl md:text-7xl text-white">Our Story</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6">
        <div className="prose prose-lg dark:prose-invert mx-auto">
          <h2 className="font-serif text-3xl text-center mb-8 text-gold">The Philosophy of Aurelian</h2>
          
          <p className="font-sans text-stone leading-loose text-lg mb-8 first-letter:text-5xl first-letter:font-serif first-letter:text-gold first-letter:mr-2 first-letter:float-left">
            Aurelian Table was born from a singular desire: to create a dining space that suspends time. 
            Located in the heart of Ahmedabad, we wanted to build a sanctuary where the chaos of the city 
            fades away, replaced by the clinking of fine crystal and the aroma of slow-roasted spices.
          </p>

          <p className="font-sans text-stone leading-loose text-lg mb-8">
            The name "Aurelian" derives from the Latin <em>aureus</em>, meaning golden. It represents our standard—the gold standard of 
            hospitality. We don't just serve food; we curate moments. From the heavy linen napkins to the 
            hand-thrown ceramic plates, every detail is a deliberate choice.
          </p>

          <div className="my-12 p-8 bg-white dark:bg-stone-900 border-l-4 border-gold shadow-sm">
             <h3 className="font-serif text-xl mb-4 text-charcoal dark:text-ivory">Sourcing & Craftsmanship</h3>
             <p className="font-sans text-stone italic">
               "We believe that 80% of a dish's success happens before the fire is even lit. It happens in the 
               selection of the produce."
             </p>
          </div>

          <h3 className="font-serif text-2xl mb-4 mt-12 text-center">A Meeting of Worlds</h3>
          <p className="font-sans text-stone leading-loose text-lg mb-8">
            Our menu is a dialogue between modern European techniques and the profound depth of Indian flavor profiles. 
            We respect tradition but are not bound by it. A French confit duck leg might sit comfortably beside a 
            saffron-infused korma reduction. This is the new language of fine dining—global, yet deeply local.
          </p>

          <div className="flex justify-center mt-16">
            <img 
               src="/ChatGPT Image Feb 8, 2026, 05_57_42 PM.png" 
               alt="Aurelian Logo" 
               className="h-24 w-auto opacity-50 dark:invert"
             />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;