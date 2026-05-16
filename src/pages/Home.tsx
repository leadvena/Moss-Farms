import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Heart, Facebook } from 'lucide-react';

const flavors = [
  'S\'mores Brownie',
  'Circus Animal Cookie',
  'Slutty Brownie',
  'Almond Joy',
  'Snickers',
  'Reese\'s',
  'Twix'
];

const reviews = [
  { text: "Absolute beast of a brownie! The Slutty Brownie is a life changer.", author: "Sarah M.", platform: "Facebook" },
  { text: "Best cookies in Elmira. You have to get there early though, they really do sell out fast!", author: "James T.", platform: "Facebook" },
  { text: "The presentation is as good as the taste. Total luxury farmstand vibes.", author: "Emily R.", platform: "Facebook" }
];

const instaPhotos = [
  'https://images.unsplash.com/photo-1558961309-629432617637?q=80&w=2000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1541779408-c355f91b42c9?q=80&w=2000&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1624353339193-4e4822709262?q=80&w=2000&auto=format&fit=crop'
];

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-24 pb-24"
    >
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop" 
            alt="Freshly baked artisan bread"
            className="w-full h-full object-cover brightness-[0.7]"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 w-full text-center md:text-left">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-8xl text-cream mb-6 leading-[1.1]">
              Baked with love. <br />
              <span className="serif-italic">Gone by noon.</span>
            </h1>
            <p className="text-xl md:text-2xl text-cream/90 font-light mb-10 tracking-wide max-w-xl">
              Fresh, artisan baked goods from our farmstand in Elmira. Small batches, big flavor.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link 
                to="/baked-goods" 
                className="bg-gold hover:bg-gold-light text-forest px-10 py-4 font-bold uppercase tracking-widest text-sm transition-all luxury-shadow group flex items-center justify-center space-x-2"
              >
                <span>See Today's Flavors</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/find-us" 
                className="bg-cream/10 backdrop-blur-md border border-cream/30 text-cream hover:bg-cream hover:text-forest px-10 py-4 font-bold uppercase tracking-widest text-sm transition-all flex items-center justify-center"
              >
                Find the Stand
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Flavor List Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Today at the Stand</h2>
          <div className="luxury-divider max-w-xs mx-auto mb-8" />
          <p className="text-forest/60 uppercase tracking-[0.2em] text-xs font-bold">Updated Daily • Freshly Baked</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          {flavors.map((flavor, index) => (
            <motion.div
              key={flavor}
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="luxury-border px-6 py-3 rounded-full bg-white hover:border-gold hover:bg-cream transition-all cursor-default shadow-sm group"
            >
              <span className="text-sm font-bold uppercase tracking-widest text-forest group-hover:text-gold transition-colors">{flavor}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pull Quote Section */}
      <section className="bg-forest py-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -ml-32 -mb-32" />
        
        <div className="max-w-4xl mx-auto px-6 text-center relative pointer-events-none">
          <Heart className="text-gold mx-auto mb-8 opacity-50" size={40} />
          <p className="text-3xl md:text-5xl text-cream font-serif italic leading-relaxed mb-8">
            "My husband said if I sell out today we can get all you can eat sushi. Help a girl out."
          </p>
          <div className="luxury-divider opacity-20 mb-8" />
          <p className="text-gold uppercase tracking-[0.3em] font-bold text-sm">— Miss Moss</p>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-2xl luxury-shadow luxury-border flex flex-col justify-between"
            >
              <div>
                <div className="flex space-x-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-lg italic text-forest/80 leading-relaxed mb-8">"{review.text}"</p>
              </div>
              <div className="flex items-center justify-between border-t border-gold/10 pt-6">
                <span className="font-bold text-sm tracking-widest uppercase">{review.author}</span>
                <span className="text-xs text-forest/40 uppercase tracking-widest font-bold">{review.platform}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Insta Grid */}
      <section>
        <div className="grid grid-cols-3">
          {instaPhotos.map((photo, index) => (
            <div key={index} className="aspect-square relative group overflow-hidden">
              <img 
                src={photo} 
                alt="Moss Farms baked goods" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-forest/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <Facebook size={24} className="text-white" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
