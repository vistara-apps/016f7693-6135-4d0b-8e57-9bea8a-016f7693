
'use client';

import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { type ReactNode } from 'react';

interface ActionButtonProps {
  variant: 'roll' | 'stash' | 'share' | 'pay';
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

export function ActionButton({
  variant,
  children,
  onClick,
  disabled = false,
  loading = false,
  className = ''
}: ActionButtonProps) {
  const baseClasses = "btn relative overflow-hidden";
  
  const variantClasses = {
    roll: "btn-primary",
    stash: "btn-accent", 
    share: "btn-ghost",
    pay: "btn-primary"
  };

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
    >
      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center bg-inherit"
        >
          <Loader2 className="w-4 h-4 animate-spin" />
        </motion.div>
      )}
      
      <motion.span
        animate={{ opacity: loading ? 0 : 1 }}
        className="flex items-center gap-2"
      >
        {children}
      </motion.span>
    </motion.button>
  );
}
