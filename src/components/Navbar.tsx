import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onCartClick: () => void;
  cartCount: number;
  onHomeClick: () => void;
}

export default function Navbar({ onCartClick, cartCount, onHomeClick }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 w-full z-50">
      <nav className="max-w-[1800px] mx-auto px-6 py-6 flex items-start justify-between">
        {/* Brand Anchor (Top Left) */}
        <button
          onClick={onHomeClick}
          className="text-4xl font-display tracking-tighter hover:skew-x-12 transition-transform duration-300"
        >
          AERU®
        </button>

        {/* Desktop Editorial Navigation (Center) */}
        <div className="hidden lg:flex flex-col items-center mt-2">
          <div className="flex space-x-12 font-body font-black uppercase tracking-[0.4em] text-[10px]">
            <a href="#" className="hover:line-through decoration-2 underline-offset-4 transition-all uppercase">Shop</a>
            <a href="#" className="hover:line-through decoration-2 underline-offset-4 transition-all uppercase">About</a>
            <a href="#" className="hover:line-through decoration-2 underline-offset-4 transition-all uppercase">Contact</a>
          </div>

          {/* Cultural Grounding Tag (Center-ish, slightly offset or below) */}
          <div className="mt-4 terminal-tag">
            EST. 2026 // POP CULTURE™
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-8">
          <div
            onClick={onCartClick}
            className="relative group cursor-pointer hover:scale-110 transition-transform p-2 bg-aeru-black text-white rounded-full sm:bg-transparent sm:text-aeru-black"
          >
            <ShoppingBag className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 bg-aeru-black text-white sm:bg-white sm:text-aeru-black text-[9px] font-black rounded-full w-4 h-4 flex items-center justify-center border border-current shadow-lg">
              {cartCount}
            </span>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 hover:bg-aeru-black hover:text-white transition-colors rounded-full"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-aeru-orange z-40 flex flex-col items-center justify-center p-8 lg:hidden">
          <div className="flex flex-col space-y-8 text-center">
            <a href="#" className="text-6xl font-display uppercase tracking-tighter" onClick={() => setIsMenuOpen(false)}>Shop</a>
            <a href="#" className="text-6xl font-display uppercase tracking-tighter" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#" className="text-6xl font-display uppercase tracking-tighter" onClick={() => setIsMenuOpen(false)}>Contact</a>
          </div>
          <div className="mt-16 terminal-tag text-lg">
            EST. 2026 // POP CULTURE™
          </div>
        </div>
      )}
    </div>
  );
}
