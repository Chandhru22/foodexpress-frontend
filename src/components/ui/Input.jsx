import { forwardRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '@utils/cn';

/**
 * Form input wired for react-hook-form (forwardRef so register() works),
 * with inline validation error and password visibility toggle.
 */
const Input = forwardRef(({ label, error, type = 'text', className, ...props }, ref) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const resolvedType = isPassword && showPassword ? 'text' : type;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={props.id || props.name} className="mb-1.5 block text-sm font-medium text-secondary">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          ref={ref}
          type={resolvedType}
          className={cn(
            'h-11 w-full rounded-[var(--radius-btn)] border bg-white px-4 text-sm text-secondary transition-all duration-200',
            'placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent/30',
            error ? 'border-danger focus:border-danger' : 'border-slate-200 focus:border-accent',
            isPassword && 'pr-11',
            className
          )}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShowPassword((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-secondary"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
      {error && <p className="mt-1.5 text-xs font-medium text-danger">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
