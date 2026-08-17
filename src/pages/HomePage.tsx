import { motion } from 'motion/react';
import { Sparkles, ShoppingBag, Terminal, Activity, Layers, Zap } from 'lucide-react';
import { PRODUCTS, Product } from '../types';

interface HomePageProps {
  key?: string;
  onAddToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
}

export default function HomePage({ onAddToCart, onProductClick }: HomePageProps) {
  const featuredProduct = PRODUCTS[0];

  return (
    <div className="bg-aeru-orange text-aeru-black overflow-hidden font-body">
      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center px-6 pt-32 pb-20">
        <div className="max-w-[1800px] w-full mx-auto grid lg:grid-cols-12 gap-12 items-center">

          {/* Hero Text */}
          <div className="lg:col-span-12 flex flex-col items-center text-center z-10">
            <div className="terminal-tag mb-8">[ PROTOCOL_V1.03 // AERU_LABS ]</div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-[15vw] lg:text-[12vw] leading-[0.8] tracking-tighter uppercase flex flex-col items-center"
            >
              <span>CITRUS</span>
              <span className="outlined-text">VEIL</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8 font-mono text-sm tracking-widest uppercase opacity-70"
            >
              High-Weight Aesthetic // Minimalist Composition
            </motion.div>
          </div>

          {/* Product Hero Action */}
          <div className="lg:col-span-12 relative flex flex-col items-center mt-[-5vh]">
            {/* Circular Wireframe */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-aeru-black/10 rounded-full animate-pulse pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 cursor-pointer group"
              onClick={() => onProductClick(featuredProduct)}
            >
              <img
                src="/C:/Users/raviiiiiiii/.gemini/antigravity/brain/f1bfcd82-c38d-4130-9855-a56adb03bd88/aeru_hero_can_orange_1772704993800.png"
                alt="AERU Citrus Veil"
                className="w-[300px] md:w-[450px] drop-shadow-[0_50px_100px_rgba(0,0,0,0.1)] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="bg-aeru-black text-white px-8 py-3 rounded-full font-display text-lg tracking-tight uppercase hover:bg-white hover:text-aeru-black transition-colors">
                  GRAB CASE — $3.20
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Bento Narrative Section */}
      <section className="bg-aeru-black text-white py-32 px-6">
        <div className="max-w-[1800px] mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-20">
            <h2 className="font-display text-7xl lg:text-9xl tracking-tighter uppercase leading-[0.8]">
              WHAT <br /> <span className="outlined-text">IS</span> <br /> AERU?
            </h2>
            <div className="max-w-md text-right font-mono text-xs opacity-50 uppercase tracking-widest pb-4">
              [ NARRATIVE_PROTOCOL // SOCIAL_INTEL ]
            </div>
          </div>

          <div className="bento-grid h-[800px] lg:h-[1000px]">
            <div className="col-span-4 lg:col-span-2 row-span-2 relative overflow-hidden group">
              <img
                src="/C:/Users/raviiiiiiii/.gemini/antigravity/brain/f1bfcd82-c38d-4130-9855-a56adb03bd88/aeru_bento_street_poster_1772705035379.png"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110 group-hover:scale-100"
                alt="Street Poster"
              />
              <div className="absolute inset-0 bg-aeru-orange/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-6 left-6 terminal-tag bg-white/10 backdrop-blur-sm">POSTER_INTEL_01</div>
            </div>

            <div className="col-span-2 lg:col-span-1 row-span-1 relative overflow-hidden group bg-aeru-orange flex items-center justify-center p-8">
              <Zap className="w-16 h-16 text-aeru-black" />
              <div className="absolute top-6 right-6 font-display text-2xl text-aeru-black">CULTURAL MOMENT</div>
            </div>

            <div className="col-span-2 lg:col-span-1 row-span-2 relative overflow-hidden group">
              <img
                src="/C:/Users/raviiiiiiii/.gemini/antigravity/brain/f1bfcd82-c38d-4130-9855-a56adb03bd88/aeru_bento_vending_machine_1772705009334.png"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                alt="Vending Machine"
              />
              <div className="absolute top-6 left-6 terminal-tag">VEND_UNIT_ALPHA</div>
            </div>

            <div className="col-span-2 lg:col-span-1 row-span-1 bg-zinc-900 flex flex-col justify-end p-8 border border-white/5">
              <div className="font-display text-4xl mb-2 italic">95%</div>
              <div className="font-mono text-[10px] opacity-40 uppercase">Saturation Efficiency</div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Lab Section */}
      <section className="bg-aeru-black text-white py-40 px-6 relative overflow-hidden border-t border-white/10">
        {/* Blueprint Watermark */}
        <div className="absolute inset-0 opacity-5 pointer-events-none select-none">
          <div className="h-full w-full" style={{ backgroundImage: 'radial-gradient(#FFF 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <Terminal className="w-6 h-6 text-aeru-orange" />
              <span className="terminal-tag">SYSTEM_BLUEPRINT // V1</span>
            </div>
            <h2 className="font-display text-6xl lg:text-8xl tracking-tighter uppercase mb-12">
              LAB-BRED <br /> <span className="text-aeru-orange">REFINEMENT</span>
            </h2>
            <div className="space-y-8 font-mono text-sm leading-relaxed opacity-60 max-w-lg">
              <p>[ 01 ] // CO2 saturation optimized at 3.8 volumes for aggressive mouthfeel.</p>
              <p>[ 02 ] // Monochromatic pigment stabilization via high-index aluminum treatment.</p>
              <p>[ 03 ] // Neutralized botanical complex ensuring zero aftertaste interference.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-square glass-card flex flex-col items-center justify-center gap-4">
              <Activity className="w-8 h-8 opacity-40" />
              <div className="text-[10px] tracking-widest font-mono uppercase">Vitals_Tracked</div>
            </div>
            <div className="aspect-square glass-card flex flex-col items-center justify-center gap-4">
              <Layers className="w-8 h-8 opacity-40 text-aeru-orange" />
              <div className="text-[10px] tracking-widest font-mono uppercase">Layer_Depth</div>
            </div>
            <div className="col-span-2 aspect-[2/1] glass-card flex items-center justify-center relative overflow-hidden">
              <div className="shimmer absolute inset-0 opacity-20" />
              <div className="font-display text-2xl tracking-[0.5em] opacity-20">AERU® PROTOCOL</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-aeru-orange py-32 px-6">
        <div className="max-w-[1800px] mx-auto text-center">
          <motion.div
            whileInView={{ scale: [0.9, 1], opacity: [0, 1] }}
            className="flex flex-col items-center"
          >
            <h2 className="font-display text-8xl md:text-[12vw] tracking-tighter uppercase leading-none mb-12">
              ENTER <br /> THE LAB
            </h2>
            <button className="bg-aeru-black text-white px-16 py-6 rounded-full font-display text-2xl uppercase tracking-tight hover:bg-white hover:text-aeru-black transition-all duration-300 active:scale-95 shadow-2xl">
              SECURE ACCESS
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
