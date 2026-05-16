import { motion } from 'motion/react';
import { Heart, Home, Users } from 'lucide-react';

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-24 pt-32"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Story Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-40">
          <div className="order-2 lg:order-1">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="aspect-[4/5] rounded-[3rem] overflow-hidden luxury-shadow relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2000&auto=format&fit=crop" 
                alt="Moss Farms Artisan Prep" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border-[20px] border-cream pointer-events-none opacity-20" />
            </motion.div>
          </div>
          <div className="space-y-10 order-1 lg:order-2">
            <div>
              <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold mb-6 block">Our Story</span>
              <h1 className="text-5xl md:text-7xl mb-8 leading-tight">
                From Our Farm <br />
                <span className="serif-italic">To Your Table</span>
              </h1>
              <div className="luxury-divider mb-10" />
            </div>
            <p className="text-xl text-forest/80 font-light leading-relaxed">
              Moss Farms began with a simple belief: that the most delicious treats aren't made in factory lines, but in small kitchens with local ingredients and real people.
            </p>
            <p className="text-lg text-forest/60 font-light leading-relaxed">
              What started as a love for baking for neighbors turned into a daily labor of love. Every morning, we're up before the sun, folding chocolate into dough and prepping our s'mores brownies so our stand is stocked for the Elmira community. 
            </p>
            <p className="text-lg text-forest/60 font-light leading-relaxed italic">
              "We don't just sell brownies; we sell moments of joy. That first bite of a warm stuffed cookie — that's what we live for."
            </p>
          </div>
        </section>

        {/* Philosophy Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Heart size={32} />,
              title: "Fresh Daily",
              description: "Everything we sell is baked fresh that morning. We never sell leftovers — once it's gone, it's gone till tomorrow!"
            },
            {
              icon: <Home size={32} />,
              title: "Community First",
              description: "We love our Elmira roots. We source local whenever possible and thrive on the daily connections at the farmstand."
            },
            {
              icon: <Users size={32} />,
              title: "Family Owned",
              description: "Moss Farms is a small family effort. From dough prep to social media, it's all us, every step of the way."
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-12 rounded-[2.5rem] luxury-shadow luxury-border text-center space-y-6 hover:-translate-y-2 transition-transform duration-500"
            >
              <div className="text-gold flex justify-center">{item.icon}</div>
              <h3 className="text-2xl">{item.title}</h3>
              <p className="text-forest/60 italic font-light leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </section>

        {/* Closing Image */}
        <section className="mt-40 rounded-[3rem] overflow-hidden aspect-[21/9] luxury-shadow relative group">
          <img 
            src="https://images.unsplash.com/photo-1590133323030-94332a67bc7d?q=80&w=2070&auto=format&fit=crop" 
            alt="Artisan bakery details" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-forest/20 group-hover:bg-forest/10 transition-colors" />
        </section>
      </div>
    </motion.div>
  );
}
