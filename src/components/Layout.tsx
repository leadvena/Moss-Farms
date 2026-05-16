import { useState, useEffect, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Facebook, Menu, X, MapPin, Clock, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Our Baked Goods', path: '/baked-goods' },
  { name: 'Preorder', path: '/preorder' },
  { name: 'Find Us', path: '/find-us' },
  { name: 'About', path: '/about' },
];

export default function Layout({ children }: { children: ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { cart, totalItems, totalPrice, removeFromCart, updateQuantity } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsCartOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'bg-cream/95 backdrop-blur-sm border-b border-gold/10 py-3 shadow-sm' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-serif font-bold tracking-tight text-forest">
              Moss <span className="text-gold">Farms</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-sm tracking-widest uppercase font-medium transition-colors hover:text-gold ${
                  location.pathname === link.path ? 'text-gold' : 'text-forest'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center space-x-4">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-forest hover:text-gold transition-colors"
              >
                <Facebook size={20} />
              </a>
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative text-forest hover:text-gold transition-colors"
              >
                <ShoppingBag size={22} />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gold text-forest text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </nav>

          {/* Mobile Menu & Cart Toggle */}
          <div className="md:hidden flex items-center space-x-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative text-forest"
            >
              <ShoppingBag size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold text-forest text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
            <button 
              className="text-forest"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-forest/20 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-cream z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-gold/10 flex justify-between items-center">
                <h3 className="text-2xl font-serif">Your <span className="serif-italic">Bag</span></h3>
                <button onClick={() => setIsCartOpen(false)} className="text-forest hover:text-gold transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <ShoppingBag size={48} className="text-gold/30" />
                    <p className="text-forest/60 italic">Your bag is currently empty.</p>
                    <Link 
                      to="/baked-goods" 
                      className="text-gold uppercase tracking-[0.2em] text-xs font-bold border-b border-gold/30 pb-1"
                    >
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex space-x-4 border-b border-gold/5 pb-6">
                      <div className="w-20 h-24 rounded-lg overflow-hidden shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow space-y-2">
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif text-lg">{item.name}</h4>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-forest/30 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="text-gold font-bold text-sm">${item.price.toFixed(2)}</p>
                        <div className="flex items-center space-x-3">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-full border border-gold/20 flex items-center justify-center text-forest/60 hover:bg-gold hover:text-forest transition-all"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-full border border-gold/20 flex items-center justify-center text-forest/60 hover:bg-gold hover:text-forest transition-all"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 bg-white border-t border-gold/10 space-y-4">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-forest/40 italic">Tax and confirmation to be calculated in checkout inquiry.</p>
                  <Link 
                    to="/preorder"
                    className="w-full bg-forest text-cream py-4 rounded-xl font-bold uppercase tracking-[0.3em] text-sm flex items-center justify-center space-x-3 hover:bg-forest-light transition-all luxury-shadow"
                  >
                    <span>Proceed to Preorder</span>
                  </Link>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-0 z-40 bg-cream pt-24 pb-12 px-6 shadow-xl md:hidden"
          >
            <nav className="flex flex-col space-y-6 items-center">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  to={link.path}
                  className={`text-lg tracking-widest uppercase font-medium ${
                    location.pathname === link.path ? 'text-gold' : 'text-forest'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-forest pt-4"
              >
                <Facebook size={20} />
                <span className="uppercase tracking-widest text-sm">Follow Us</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-forest text-cream pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div>
            <span className="text-2xl font-serif font-bold tracking-tight mb-4 block">
              Moss <span className="text-gold">Farms</span>
            </span>
            <p className="text-cream/70 leading-relaxed max-w-xs mx-auto md:mx-0">
              Artisan farmhouse bakery specializing in small-batch brownies and cookies.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="uppercase tracking-widest text-xs font-bold text-gold">Visit Us</h4>
            <div className="flex items-center justify-center md:justify-start space-x-3 text-cream/80">
              <MapPin size={18} className="text-gold shrink-0" />
              <span>1255 College Ave, Elmira, NY 14901</span>
            </div>
            <div className="flex items-center justify-center md:justify-start space-x-3 text-cream/80">
              <Clock size={18} className="text-gold shrink-0" />
              <span>Open Daily — First Come, First Served</span>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="uppercase tracking-widest text-xs font-bold text-gold">Connect</h4>
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 hover:text-gold transition-colors text-cream/80"
            >
              <Facebook size={18} />
              <span>Moss Farms on Facebook</span>
            </a>
            <p className="text-cream/50 text-xs pt-4">
              © {new Date().getFullYear()} Moss Farms bakery. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
