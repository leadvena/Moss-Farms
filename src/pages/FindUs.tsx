import { motion } from 'motion/react';
import { MapPin, Clock, Phone, Facebook, Navigation } from 'lucide-react';

export default function FindUs() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-24 pt-32"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Info Section */}
          <div className="space-y-16">
            <div>
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="inline-flex items-center space-x-2 text-gold uppercase tracking-[0.3em] text-xs font-bold mb-6"
              >
                <MapPin size={14} />
                <span>Local Farmstand</span>
              </motion.div>
              <h1 className="text-5xl md:text-7xl mb-8 leading-tight">
                Visit the <br />
                <span className="serif-italic">Artisan Stand</span>
              </h1>
              <p className="text-forest/60 text-lg font-light leading-relaxed max-w-xl">
                We're located on the charming College Ave in Elmira. Look for the artisan farmhouse stand surrounded by seasonal blooms.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start space-x-6 group">
                <div className="bg-white w-14 h-14 rounded-full flex items-center justify-center shrink-0 luxury-shadow group-hover:bg-gold group-hover:text-cream transition-all duration-500">
                  <Navigation size={22} className="text-gold group-hover:text-cream" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-forest/40 mb-2">Location</h4>
                  <p className="text-xl font-medium">1255 College Ave, Elmira, NY 14901</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="bg-white w-14 h-14 rounded-full flex items-center justify-center shrink-0 luxury-shadow group-hover:bg-gold group-hover:text-cream transition-all duration-500">
                  <Clock size={22} className="text-gold group-hover:text-cream" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-forest/40 mb-2">Hours</h4>
                  <p className="text-xl font-medium">Open Daily • First Come, First Served</p>
                  <p className="text-sm text-forest/60 mt-1">We bake till we sell out!</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="bg-white w-14 h-14 rounded-full flex items-center justify-center shrink-0 luxury-shadow group-hover:bg-gold group-hover:text-cream transition-all duration-500">
                  <Facebook size={22} className="text-gold group-hover:text-cream" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-forest/40 mb-2">Daily Updates</h4>
                  <a 
                    href="https://facebook.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xl font-medium hover:text-gold transition-colors border-b border-gold/30"
                  >
                    Follow us on Facebook
                  </a>
                  <p className="text-sm text-forest/60 mt-1">Check for today's specific restock times.</p>
                </div>
              </div>
            </div>

            <div className="bg-cream border border-gold/10 p-8 rounded-2xl italic text-forest/70">
              "We love our community! Stop by and say hi — if we're out of baked goods, we're always happy for a quick chat."
            </div>
          </div>

          {/* Map Section */}
          <div className="h-[600px] w-full bg-white rounded-[2rem] overflow-hidden luxury-shadow luxury-border relative group">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2953.538520286348!2d-76.82421332341496!3d42.10398297121769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d0696953046fdf%3A0xe5a3e1f0e42d7c8e!2s1255%20College%20Ave%2C%20Elmira%2C%20NY%2014901!5e0!3m2!1sen!2sus!4v1715865200000!5m2!1sen!2sus" 
              className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-1000"
              allowFullScreen={true}
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
