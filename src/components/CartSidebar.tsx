import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, Plus, Minus, Sparkles } from 'lucide-react';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export default function CartSidebar({ isOpen, onClose, items, onUpdateQuantity, onRemove }: CartSidebarProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeShippingThreshold = 40;
  const progress = Math.min((subtotal / freeShippingThreshold) * 100, 100);
  const remaining = Math.max(freeShippingThreshold - subtotal, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-aeru-orange text-aeru-black z-[101] border-l border-aeru-black shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="p-8 border-b border-aeru-black flex items-center justify-between">
              <h2 className="font-display text-4xl tracking-tighter uppercase flex items-center gap-4">
                <ShoppingBag className="w-8 h-8" />
                BAG
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-aeru-black hover:text-white rounded-full transition-colors group">
                <X className="w-8 h-8 group-hover:rotate-90 transition-transform" />
              </button>
            </div>

            <div className="px-8 py-4 bg-aeru-black text-white/40">
              <div className="flex justify-between items-center mb-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em]">[ PROTOCOL_CARGO ]</span>
                <span className="font-mono text-[10px] uppercase">
                  {remaining > 0 ? `DEFICIT: $${remaining.toFixed(2)}` : 'READY FOR EXTRACTION'}
                </span>
              </div>
              <div className="h-1 w-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-white opacity-60"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar">
              <AnimatePresence initial={false}>
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-20 font-mono text-xs uppercase opacity-40 tracking-widest"
                  >
                    // EMPTY_BAG_EXCEPTION
                  </motion.div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      className="flex gap-6 group"
                    >
                      <div className="w-24 h-24 bg-aeru-black/5 border border-aeru-black/10 overflow-hidden shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="font-display text-xl leading-none uppercase tracking-tight">{item.name}</h4>
                            <button onClick={() => onRemove(item.id)} className="text-aeru-black/20 hover:text-aeru-black transition-colors">
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                          <p className="font-mono text-[10px] opacity-40 mt-1 uppercase tracking-widest">{item.tagline}</p>
                        </div>
                        <div className="flex justify-between items-end">
                          <div className="flex items-center border border-aeru-black h-8 bg-transparent">
                            <button
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              className="px-2 hover:bg-aeru-black hover:text-white border-r border-aeru-black"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-4 font-mono text-xs">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="px-2 hover:bg-aeru-black hover:text-white border-l border-aeru-black"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-display text-xl tracking-tighter">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            <div className="p-8 border-t border-aeru-black space-y-6">
              <div className="space-y-3">
                <div className="flex justify-between font-display text-2xl uppercase tracking-tighter">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-mono text-[10px] opacity-40 uppercase tracking-widest">
                  <span>Shipping</span>
                  <span>Calculated at Extraction</span>
                </div>
              </div>
              <button className="w-full bg-aeru-black text-white py-6 rounded-none font-display text-2xl uppercase tracking-tight hover:bg-white hover:text-aeru-black border border-aeru-black transition-all">
                SECURE UNITS
              </button>
              <div className="flex justify-center gap-2">
                <div className="terminal-tag opacity-20">ENCRYPTED</div>
                <div className="terminal-tag opacity-20">AUTH_READY</div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
