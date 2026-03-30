import { motion, AnimatePresence } from 'framer-motion';
import { forwardRef } from 'react';
import { 
  ChevronDown, 
  ChevronUp, 
  MoreVertical 
} from 'lucide-react';

const Card = forwardRef(({ 
  children, 
  title,
  subtitle,
  loading = false,
  expandable = false,
  expanded = false,
  onToggle,
  className = '',
  shadow = 'lg',
  ...props 
}, ref) => {
  
  const baseClasses = `bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl 
                     border border-gray-200/50 dark:border-gray-700/50 shadow-${shadow} 
                     overflow-hidden transition-all duration-300 hover:shadow-xl 
                     ${className}`;

  return (
    <motion.div 
      ref={ref}
      className={baseClasses}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      {...props}
    >
      {/* Header */}
      {(title || subtitle || expandable) && (
        <div className="p-6 pb-4 border-b border-gray-200/30 dark:border-gray-700/50">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              {title && (
                <h3 className="font-bold text-lg lg:text-xl bg-gradient-to-r 
                              from-gray-900 to-gray-700 dark:from-white bg-clip-text 
                              text-transparent leading-tight">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-sm text-gray-600 dark:text-gray-400">{subtitle}</p>
              )}
            </div>
            
            <div className="flex items-center space-x-2">
              {expandable && (
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={onToggle}
                  className="p-2 hover:bg-gray-100/50 dark:hover:bg-gray-800/50 
                            rounded-xl transition-all"
                >
                  {expanded ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </motion.button>
              )}
              
              <button className="p-2 hover:bg-gray-100/50 dark:hover:bg-gray-800/50 
                               rounded-xl transition-all opacity-0 group-hover:opacity-100">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <AnimatePresence>
        <motion.div
          key={expanded ? 'expanded' : 'collapsed'}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <div className={`p-6 ${!title && !subtitle && !expandable ? 'pt-0' : ''}`}>
            {loading ? (
              <div className="space-y-4">
                <div className="skeleton h-32 rounded-2xl" />
                <div className="space-y-2">
                  <div className="skeleton h-4 w-3/4" />
                  <div className="skeleton h-4 w-1/2" />
                </div>
              </div>
            ) : (
              children
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
});

Card.displayName = 'Card';

export default Card;