import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { cn } from '@utils/cn';

const VARIANT_CLASSES = {
  primary: 'bg-primary text-white hover:bg-primary-hover shadow-sm hover:shadow-premium',
  secondary: 'bg-secondary text-white hover:bg-secondary-hover',
  accent: 'bg-accent text-white hover:bg-accent-hover',
  outline: 'border-2 border-secondary/15 text-secondary hover:border-primary hover:text-primary bg-transparent',
  ghost: 'bg-transparent text-secondary hover:bg-secondary/5',
  danger: 'bg-danger text-white hover:bg-danger/90',
};

const SIZE_CLASSES = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-sm',
  lg: 'h-13 px-8 text-base',
};

/**
 * App-wide button. Every interactive click surface should use this
 * rather than a raw <button> so ripple/hover/loading states stay consistent.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  className,
  onClick,
  type = 'button',
  fullWidth = false,
  icon: Icon,
  ...props
}) {
  const [ripples, setRipples] = useState([]);

  const handleClick = useCallback(
    (e) => {
      if (disabled || isLoading) return;

      const rect = e.currentTarget.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      const id = Date.now();

      setRipples((prev) => [...prev, { id, x, y, size }]);
      setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 620);

      onClick?.(e);
    },
    [disabled, isLoading, onClick]
  );

  return (
    <motion.button
      type={type}
      disabled={disabled || isLoading}
      onClick={handleClick}
      whileHover={disabled || isLoading ? {} : { scale: 1.02 }}
      whileTap={disabled || isLoading ? {} : { scale: 0.97 }}
      transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'relative isolate overflow-hidden inline-flex items-center justify-center gap-2 rounded-[var(--radius-btn)] font-semibold transition-colors duration-200',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
      {!isLoading && Icon && <Icon className="h-4 w-4" />}
      <span>{children}</span>

      {ripples.map((r) => (
        <span
          key={r.id}
          className="ripple-effect"
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
        />
      ))}
    </motion.button>
  );
}
