import React, { ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from '../lib/utils';

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary';
  className?: string;
  children?: ReactNode;
}

export function Button({ variant = 'primary', className, children, ...props }: ButtonProps) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
      whileHover={{
        scale: 1.04,
        boxShadow: '0 0 28px rgba(255,251,244,0.5), 0 0 60px rgba(255,251,244,0.18), 0 4px 20px rgba(0,0,0,0.5)',
      }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "relative px-6 py-2.5 rounded-lg font-satoshi font-medium text-sm tracking-wide transition-colors duration-200",
        variant === 'primary' 
          ? "bg-floral-white text-smoky-black shadow-[0_0_12px_rgba(255,251,244,0.2),0_2px_8px_rgba(0,0,0,0.35)] hover:bg-[#EEF5F1]"
          : "bg-transparent text-floral-white border border-border-dark",
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
