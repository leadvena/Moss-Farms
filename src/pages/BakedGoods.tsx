import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Zap, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const products = [
  {
    id: "smores-brownie",
    name: "S'mores Brownies",
    price: 4.50,
    description: "Our signature dense brownie topped with toasted marshmallow, graham cracker crunch, and Hershey's pieces.",
    image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: "slutty-brownie",
    name: "Slutty Brownie",
    price: 5.50,
    description: "The ultimate triple-threat: a layer of chocolate chip cookie dough, Oreos, and decadent brownie.",
    image: "https://images.unsplash.com/photo-1579737083163-094c489b09df?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: "circus-cookies",
    name: "Circus Animal Cookies",
    price: 3.75,
    description: "Nostalgic pink and white frosted circus animals mixed into a soft sugar cookie base.",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: "almond-joy-cookies",
    name: "Almond Joy Cookies",
    price: 4.00,
    description: "A coconut lover's dream: dark chocolate chunks, shredded coconut, and whole roasted almonds.",
    image: "https://images.unsplash.com/photo-1558961309-629432617637?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: "snickers-cookies",
    name: "Snickers Stuffed Cookies",
    price: 4.50,
    description: "Thick peanut butter dough wrapped around a fun-sized Snickers bar for a gooey caramel center.",
    image: "https://images.unsplash.com/photo-1481391243133-f96216dcb5d2?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: "twix-cookies",
    name: "Twix Cookies",
    price: 4.25,
    description: "Shortbread cookie base topped with buttery caramel and a thick layer of milk chocolate.",
    image: "https://images.unsplash.com/photo-1603532646255-a5d625406087?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: "reeses-smores",
    name: "Reese's S'mores",
    price: 4.50,
    description: "Peanut butter cookie base with chocolate chips, graham cracker pieces, and mini Reese's cups.",
    image: "https://images.unsplash.com/photo-1582293041079-7814c2f12063?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: "rotating-stuffed",
    name: "Rotating Stuffed Cookies",
    price: 5.00,
    description: "Every day we bring a new surprise stuffed creation. Come see what's hidden inside today!",
    image: "https://images.unsplash.com/photo-1558599062-80c214436695?q=80&w=2000&auto=format&fit=crop"
  }
];

export default function BakedGoods() {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-24"
    >
      {/* Page Header */}
      <section className="bg-cream border-b border-gold/10 pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl mb-6"
          >
            Our <span className="serif-italic">Baked Goods</span>
          </motion.h1>
          <p className="text-forest/60 max-w-2xl mx-auto text-lg font-light tracking-wide">
            Hand-crafted in small batches every morning. We use local ingredients and lots of heart to bring you the best treats in New York.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-6 pt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: (index % 3) * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl mb-6 relative luxury-shadow">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 flex flex-col items-end space-y-2">
                  <div className="bg-gold text-forest text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full flex items-center space-x-2 shadow-lg">
                    <Zap size={10} className="fill-forest" />
                    <span>First Come First Served</span>
                  </div>
                </div>
                {/* Quick Add Overlay */}
                <div className="absolute inset-0 bg-forest/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button 
                    onClick={() => addToCart(product)}
                    className="bg-cream text-forest p-4 rounded-full shadow-xl hover:bg-gold hover:text-cream transition-all transform translate-y-4 group-hover:translate-y-0 duration-300"
                  >
                    <Plus size={24} />
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-2xl group-hover:text-gold transition-colors">{product.name}</h3>
                <span className="text-gold font-bold text-lg">${product.price.toFixed(2)}</span>
              </div>
              <p className="text-forest/70 font-light leading-relaxed mb-6 line-clamp-2">
                {product.description}
              </p>
              <button 
                onClick={() => addToCart(product)}
                className="w-full flex items-center justify-center space-x-2 border border-gold/20 py-3 rounded-xl hover:bg-gold hover:text-forest transition-all group/btn"
              >
                <ShoppingBag size={18} className="text-gold group-hover/btn:text-forest" />
                <span className="text-xs uppercase tracking-[0.2em] font-bold">Add to Bag</span>
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 mt-32">
        <div className="bg-forest rounded-[3rem] p-12 md:p-24 text-center overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -mr-48 -mt-48" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl text-cream mb-8 leading-tight">
              Want to <span className="serif-italic">guarantee</span> yours?
            </h2>
            <p className="text-cream/70 text-lg mb-12 max-w-xl mx-auto font-light">
              We offer limited preorders for those who want to skip the race to the stand. Secure your favorites today.
            </p>
            <Link 
              to="/preorder" 
              className="inline-flex items-center space-x-3 bg-gold hover:bg-gold-light text-forest px-12 py-5 font-bold uppercase tracking-[0.2em] text-sm transition-all luxury-shadow group"
            >
              <span>Build Your Preorder Box</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
