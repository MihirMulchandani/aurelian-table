import React, { useState } from 'react';
import { MenuCategory } from '../types';
import { ChevronDown, ChevronUp } from 'lucide-react';

const menuData: MenuCategory[] = [
  {
    title: "Starters & Small Plates",
    items: [
      { id: 's1', name: 'Truffle Mushroom Pate', description: 'Wild mushroom mousse, sourdough crostini, truffle oil', price: 650, isVegetarian: true },
      { id: 's2', name: 'Burrata & Heirloom Tomato', description: 'Fresh burrata, basil pesto, balsamic glaze, pine nuts', price: 850, isVegetarian: true },
      { id: 's3', name: 'Seared Scallops', description: 'Cauliflower purée, crispy pancetta, lemon butter foam', price: 1200, isVegetarian: false },
    ]
  },
  {
    title: "Indian Signature Selection",
    items: [
      { id: 'i1', name: 'Galouti Kebab on Saffron Sheermal', description: 'Melt-in-mouth lamb pate, saffron infused bread, mint chutney', price: 950, isVegetarian: false, isSignature: true },
      { id: 'i2', name: 'Jackfruit Haleem', description: 'Slow-cooked young jackfruit, broken wheat, barista onions, rose petals', price: 750, isVegetarian: true },
      { id: 'i3', name: 'Tandoori Jumbo Prawns', description: 'Kasundi mustard marinade, charred lemon, coriander emulsion', price: 1450, isVegetarian: false },
      { id: 'i4', name: 'Paneer Pinwheel', description: 'Cottage cheese stuffed with spinach and nuts, makhani glaze', price: 800, isVegetarian: true },
    ]
  },
  {
    title: "Mains (Global)",
    items: [
      { id: 'm1', name: 'Herb Crusted Lamb Rack', description: 'New Zealand lamb, fondant potato, rosemary jus', price: 2100, isVegetarian: false },
      { id: 'm2', name: 'Wild Mushroom Risotto', description: 'Arborio rice, porcini, parmesan crisp, truffle oil', price: 1100, isVegetarian: true },
      { id: 'm3', name: 'Pan Seared Salmon', description: 'Asparagus, hollandaise sauce, dill oil', price: 1800, isVegetarian: false },
    ]
  },
  {
    title: "Indian Curries & Breads",
    items: [
      { id: 'c1', name: 'Dal Aurelian', description: 'Black lentils slow-cooked for 24 hours, finished with white butter', price: 750, isVegetarian: true, isSignature: true },
      { id: 'c2', name: 'Nalli Nihari', description: 'Slow-braised lamb shanks, aromatic spices, coriander garnish', price: 1350, isVegetarian: false },
      { id: 'c3', name: 'Truffle & Cheese Kulcha', description: 'Tandoor baked bread stuffed with cheddar and truffle oil', price: 450, isVegetarian: true },
      { id: 'c4', name: 'Butter Naan Basket', description: 'Assortment of garlic, butter, and plain naan', price: 350, isVegetarian: true },
    ]
  },
  {
    title: "Desserts",
    items: [
      { id: 'd1', name: 'Dark Chocolate Fondant', description: '70% cocoa, vanilla bean ice cream, raspberry coulis', price: 550, isVegetarian: true },
      { id: 'd2', name: 'Saffron Milk Cake', description: 'Soaked sponge, saffron milk, pistachio crumble, silver leaf', price: 450, isVegetarian: true },
      { id: 'd3', name: 'Rose & Cardamom Panna Cotta', description: 'Wobbly cream pudding, rose syrup, crystallized petals', price: 450, isVegetarian: true },
    ]
  }
];

const Menu: React.FC = () => {
  const [openCategory, setOpenCategory] = useState<string | null>("Indian Signature Selection");

  const toggleCategory = (title: string) => {
    setOpenCategory(openCategory === title ? null : title);
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-ivory dark:bg-darkbg text-charcoal dark:text-ivory transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gold uppercase tracking-widest text-xs font-bold block mb-2">Culinary Excellence</span>
          <h1 className="font-serif text-4xl md:text-6xl mb-6">Our Menu</h1>
          <p className="font-sans text-stone text-sm md:text-base max-w-lg mx-auto">
            A curation of flavors designed to evoke emotion and memory. 
            Prices are exclusive of applicable government taxes.
          </p>
        </div>

        {/* Menu Accordion */}
        <div className="space-y-4">
          {menuData.map((category) => (
            <div key={category.title} className="border-b border-stone/20">
              <button
                onClick={() => toggleCategory(category.title)}
                className="w-full py-6 flex justify-between items-center text-left focus:outline-none group"
              >
                <h2 className="font-serif text-xl md:text-2xl group-hover:text-gold transition-colors">
                  {category.title}
                </h2>
                {openCategory === category.title ? (
                  <ChevronUp className="text-gold" />
                ) : (
                  <ChevronDown className="text-stone group-hover:text-gold" />
                )}
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openCategory === category.title ? 'max-h-[1000px] opacity-100 pb-8' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="grid gap-8">
                  {category.items.map((item) => (
                    <div key={item.id} className="flex flex-col md:flex-row md:justify-between md:items-baseline">
                      <div className="md:pr-8">
                        <div className="flex items-center mb-1">
                          {item.isVegetarian ? (
                            <span className="h-3 w-3 border border-green-600 flex items-center justify-center mr-2 flex-shrink-0" title="Vegetarian">
                              <span className="h-1.5 w-1.5 bg-green-600 rounded-full"></span>
                            </span>
                          ) : (
                            <span className="h-3 w-3 border border-red-800 flex items-center justify-center mr-2 flex-shrink-0" title="Non-Vegetarian">
                              <span className="h-1.5 w-1.5 bg-red-800 rounded-full"></span>
                            </span>
                          )}
                          <h3 className="font-serif text-lg font-medium">
                            {item.name}
                            {item.isSignature && <span className="ml-2 text-[10px] text-white bg-gold px-2 py-0.5 rounded-sm align-middle uppercase tracking-wider">Signature</span>}
                          </h3>
                        </div>
                        <p className="font-sans text-stone text-sm italic">{item.description}</p>
                      </div>
                      <div className="mt-2 md:mt-0 font-sans font-medium text-gold whitespace-nowrap">
                        ₹ {item.price}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
            <p className="text-xs text-stone uppercase tracking-widest mb-2">Dietary Requirements</p>
            <p className="text-sm text-stone max-w-md mx-auto">
                Please inform your server of any allergies or dietary restrictions. 
                We are happy to accommodate vegan and gluten-free requests.
            </p>
        </div>
      </div>
    </div>
  );
};

export default Menu;