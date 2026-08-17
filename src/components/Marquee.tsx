import { motion } from 'motion/react';

export default function Marquee() {
  const messages = [
    "✨ Free shipping on orders over $40 ✨",
    "🍫 New Limited Edition: Cosmic Caramel 🍫",
    "✨ Free shipping on orders over $40 ✨",
    "🍫 New Limited Edition: Cosmic Caramel 🍫",
    "✨ Free shipping on orders over $40 ✨",
  ];

  return (
    <div className="bg-primary text-secondary py-2 overflow-hidden whitespace-nowrap border-b-4 border-secondary">
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="flex"
      >
        {messages.map((msg, i) => (
          <span key={i} className="mx-4 font-bold uppercase tracking-widest text-sm shrink-0">
            {msg}
          </span>
        ))}
        {/* Duplicate for seamless loop */}
        {messages.map((msg, i) => (
          <span key={`dup-${i}`} className="mx-4 font-bold uppercase tracking-widest text-sm shrink-0">
            {msg}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
