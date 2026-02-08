import React from 'react';
import { Phone, MapPin, Clock, Mail, Smartphone } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-ivory dark:bg-darkbg text-charcoal dark:text-ivory transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-6xl mb-4">Reservations</h1>
          <p className="font-sans text-stone max-w-lg mx-auto">
            We invite you to join us. For parties larger than 8, please contact us directly for private dining arrangements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Info */}
          <div className="space-y-10">
            {/* Phone CTA */}
            <div className="bg-white dark:bg-stone-900 p-8 shadow-sm border-t-4 border-gold">
              <h2 className="font-serif text-2xl mb-6">Book a Table</h2>
              <p className="text-stone mb-6">Immediate assistance available via Phone or WhatsApp.</p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="tel:+919638808069" 
                  className="flex-1 flex items-center justify-center px-6 py-4 bg-charcoal text-white dark:bg-gold dark:text-white hover:bg-gold dark:hover:bg-white dark:hover:text-charcoal transition-colors uppercase tracking-wider text-sm font-bold"
                >
                  <Phone size={18} className="mr-2" />
                  Call Now
                </a>
                <a 
                  href="https://wa.me/919638808069" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center px-6 py-4 border border-charcoal text-charcoal dark:border-ivory dark:text-ivory hover:bg-charcoal hover:text-white dark:hover:bg-ivory dark:hover:text-charcoal transition-colors uppercase tracking-wider text-sm font-bold"
                >
                  <Smartphone size={18} className="mr-2" />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start space-x-4">
              <Clock className="text-gold mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-serif text-lg font-bold mb-2">Operating Hours</h3>
                <div className="text-stone space-y-1">
                  <p><span className="w-24 inline-block font-semibold">Lunch:</span> 12:30 PM – 3:00 PM</p>
                  <p><span className="w-24 inline-block font-semibold">Dinner:</span> 7:00 PM – 11:30 PM</p>
                  <p className="text-sm italic mt-2 text-gold">Open all 7 days of the week.</p>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start space-x-4">
              <MapPin className="text-gold mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-serif text-lg font-bold mb-2">Location</h3>
                <p className="text-stone">
                  Sindhu Bhavan Marg, Bodakdev,<br />
                  Ahmedabad, Gujarat 380054<br />
                  India
                </p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="h-[400px] lg:h-auto bg-stone-200 w-full relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.1876935583685!2d72.5028563150005!3d23.053578084937443!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9b5a4b7f4c57%3A0x6b4f7e1b5f4c5c7d!2sSindhu%20Bhavan%20Marg%2C%20Ahmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1629876543210!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              className="grayscale hover:grayscale-0 transition-all duration-500"
              title="Aurelian Table Location"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;