import { motion, AnimatePresence } from 'framer-motion';
import { forwardRef, cloneElement } from 'react';
import { Loader2 } from 'lucide-react';

const ButtonVariants = {
  primary: 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl',
  secondary: 'bg-white/80 dark:bg-gray-800/80 border-2 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 text-gray-900 dark:text-white shadow-lg hover:shadow-xl',
  success: 'bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl',
  danger: 'bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white shadow-lg hover:shadow-xl',
  ghost: 'hover:bg-gray-100/50 dark:hover:bg-gray-800/50 backdrop-blur-xl border border-gray-200/50 dark:border-gray-700/50 text-gray-700 dark:text-gray-300'
};

const ButtonSizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
  xl: 'px-12 py-6 text-lg'
};

const Button = forwardRef(({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  loading = false,
  disabled = false,
  className = '',
  icon: Icon,
  onClick,
  ...props 
}, ref) => {
  
  const baseClasses = `font-bold uppercase tracking-wide rounded-2xl inline-flex items-center 
                     justify-center focus:outline-none focus:ring-4 focus:ring-offset-2 
                     transition-all duration-200 transform active:scale-95 disabled:opacity-50 
                     disabled:cursor-not-allowed shadow-md ${ButtonVariants[variant]} ${ButtonSizes[size]} ${className}`;

  return (
    <motion.button
      ref={ref}
      className={baseClasses}
      disabled={disabled || loading}
      onClick={onClick}
      whileHover={!disabled && !loading ? { scale: 1.02 } : {}}
      whileTap={!disabled && !loading ? { scale: 0.98 } : {}}
      {...props}
    >
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 360 }}
            exit={{ opacity: 0 }}
            transition={{ rotate: { duration: 1, repeat: Infinity, ease: 'linear' } }}
            className="flex items-center space-x-2"
          >
            <Loader2 className="w-4 h-4 animate-spin" />
            {Icon && <Icon className="w-4 h-4" />}
            <span>{children}</span>
          </motion.div>
        ) : (
          <motion.span
            key="content"
            className="flex items-center space-x-2"
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
          >
            {Icon && <Icon className="w-4 h-4 md:w-5 md:h-5" />}
            <span>{children}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
});

Button.displayName = 'Button';

export default Button;