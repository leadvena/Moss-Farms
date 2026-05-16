import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle2, ShoppingBag, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Preorder() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const { cart, totalPrice, clearCart } = useCart();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
      clearCart();
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-24 pt-32"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center space-x-2 text-gold uppercase tracking-[0.3em] text-xs font-bold mb-6"
          >
            <ShoppingBag size={14} />
            <span>Secure Your Sweets</span>
          </motion.div>
          <h1 className="text-5xl md:text-7xl mb-8">
            Complete <span className="serif-italic">Preorder Inquiry</span>
          </h1>
          <p className="text-forest/60 text-lg font-light max-w-2xl mx-auto leading-relaxed">
            Fill out your details below to submit your preorder request. We'll confirm availability and total cost via Facebook message within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Form Section */}
          <div className="lg:col-span-2 bg-white rounded-3xl luxury-shadow luxury-border overflow-hidden">
            {formState === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-16 text-center"
              >
                <div className="bg-gold/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 size={40} className="text-gold" />
                </div>
                <h2 className="text-4xl mb-4">Inquiry Received!</h2>
                <p className="text-forest/60 max-w-sm mx-auto mb-10 leading-relaxed">
                  Thank you for choosing Moss Farms. We'll be in touch soon on Facebook to confirm your order details.
                </p>
                <button 
                  onClick={() => setFormState('idle')}
                  className="text-gold uppercase tracking-[0.2em] text-xs font-bold border-b border-gold/30 pb-1 hover:border-gold transition-colors"
                >
                  Submit another inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label htmlFor="name" className="block text-xs uppercase tracking-[0.2em] font-bold text-forest/50">Full Name</label>
                    <input 
                      required
                      type="text" 
                      id="name"
                      placeholder="Your Name"
                      className="w-full bg-cream/50 border-b border-gold/20 py-4 px-0 focus:outline-none focus:border-gold transition-colors placeholder:text-forest/10 text-lg"
                    />
                  </div>
                  <div className="space-y-4">
                    <label htmlFor="phone" className="block text-xs uppercase tracking-[0.2em] font-bold text-forest/50">Phone Number</label>
                    <input 
                      required
                      type="tel" 
                      id="phone"
                      placeholder="(555) 000-0000"
                      className="w-full bg-cream/50 border-b border-gold/20 py-4 px-0 focus:outline-none focus:border-gold transition-colors placeholder:text-forest/10 text-lg"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label htmlFor="date" className="block text-xs uppercase tracking-[0.2em] font-bold text-forest/50">Requested Pickup Date</label>
                    <input 
                      required
                      type="date" 
                      id="date"
                      className="w-full bg-cream/50 border-b border-gold/20 py-4 px-0 focus:outline-none focus:border-gold transition-colors text-lg"
                    />
                  </div>
                  <div className="space-y-4">
                    <label htmlFor="fb" className="block text-xs uppercase tracking-[0.2em] font-bold text-forest/50">Facebook Name / Profile Link</label>
                    <input 
                      required
                      type="text" 
                      id="fb"
                      placeholder="For confirmation"
                      className="w-full bg-cream/50 border-b border-gold/20 py-4 px-0 focus:outline-none focus:border-gold transition-colors placeholder:text-forest/10 text-lg"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label htmlFor="notes" className="block text-xs uppercase tracking-[0.2em] font-bold text-forest/50">Special Notes or Custom Requests</label>
                  <textarea 
                    id="notes"
                    rows={4}
                    placeholder="Allergies, specific flavor combinations, or box layout requests..."
                    className="w-full bg-cream/50 border-b border-gold/20 py-4 px-0 focus:outline-none focus:border-gold transition-colors placeholder:text-forest/10 text-lg resize-none"
                  />
                </div>

                <div className="pt-8">
                  <button 
                    disabled={formState === 'submitting' || cart.length === 0}
                    type="submit"
                    className="w-full bg-forest text-cream py-6 rounded-xl font-bold uppercase tracking-[0.3em] text-sm flex items-center justify-center space-x-4 hover:bg-forest-light transition-all luxury-shadow disabled:opacity-50 group"
                  >
                    <span>{formState === 'submitting' ? 'Processing...' : 'Send Preorder Inquiry'}</span>
                    <Send size={18} className={`${formState === 'submitting' ? 'animate-pulse' : 'group-hover:translate-x-1'} transition-transform`} />
                  </button>
                  {cart.length === 0 && (
                    <p className="text-center mt-4 text-xs text-red-500 font-bold uppercase tracking-wider">Please add items to your bag first</p>
                  )}
                  <p className="text-center mt-6 text-xs text-forest/40 italic leading-relaxed">
                    By submitting, you agree that this is an inquiry only. Pricing is subject to change based on actual weight and customizations.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Cart Summary Section */}
          <div className="bg-cream p-8 rounded-3xl luxury-border luxury-shadow h-fit sticky top-32">
            <div className="flex items-center space-x-3 text-forest mb-8 border-b border-gold/10 pb-4">
              <ShoppingCart size={20} className="text-gold" />
              <h3 className="font-serif text-xl">Order Summary</h3>
            </div>

            <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto">
              {cart.length === 0 ? (
                <p className="text-forest/40 italic text-sm text-center py-8">Your bag is empty.</p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div className="flex-grow pr-4">
                      <p className="font-bold text-forest">{item.name}</p>
                      <p className="text-forest/60">x {item.quantity}</p>
                    </div>
                    <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-gold/10 pt-6 space-y-4">
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Estimated Total</span>
                <span className="text-gold">${totalPrice.toFixed(2)}</span>
              </div>
              <p className="text-[10px] text-forest/40 uppercase tracking-widest leading-relaxed">
                * Prices confirmed via messenger based on current farmstand supply
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
