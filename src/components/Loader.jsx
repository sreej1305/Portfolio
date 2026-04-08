import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function Loader({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[999] bg-background flex flex-col items-center justify-center"
    >
      <motion.div
        animate={{ 
          rotate: [0, 180, 360],
          scale: [1, 1.2, 1]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "linear"
        }}
        className="w-16 h-16 flex items-center justify-center text-primary drop-shadow-[0_0_15px_rgba(138,43,226,0.5)]"
      >
        <Sparkles className="w-12 h-12" />
      </motion.div>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 200 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="h-1 bg-gradient-to-r from-primary to-accent mt-8 rounded-full"
      />
      <motion.span 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 font-mono text-sm tracking-widest text-muted-foreground uppercase"
      >
        Loading Experience
      </motion.span>
    </motion.div>
  );
}
