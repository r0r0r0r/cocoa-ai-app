import { motion } from 'motion/react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string;
  product: Product;
  onAddToCart: (product: Product) => void;
  onClick: (product: Product) => void;
  index: number;
}

export default function ProductCard({ product, onAddToCart, onClick, index }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group bg-aeru-orange text-aeru-black border border-aeru-black/10 overflow-hidden cursor-pointer"
      onClick={() => onClick(product)}
    >
      <div className="aspect-[3/4] overflow-hidden relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 terminal-tag bg-white/10">ID_{product.id.substring(0, 4)}</div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-2xl uppercase tracking-tighter mb-1">{product.name}</h3>
        <p className="font-mono text-[10px] opacity-100 mb-6 uppercase tracking-widest">{product.tagline}</p>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className="w-full bg-aeru-black text-white py-3 rounded-none font-display text-sm tracking-widest hover:bg-white hover:text-aeru-black border border-aeru-black transition-all"
        >
          ADD TO LAB
        </button>
      </div>
    </motion.div>
  );
}
