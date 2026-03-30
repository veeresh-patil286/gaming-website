'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2 } from 'lucide-react';
import { forwardRef, useEffect, useRef } from 'react';

const Modal = forwardRef(({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  loading = false,
  size = 'md',
  className = '',
  showClose = true,
  ...props 
}, ref) => {
  
  const overlayRef = useRef(null);
  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-6xl'
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current && onClose) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="modal-overlay"
        ref={overlayRef}
        onClick={handleOverlayClick}
      >
        <motion.div
          ref={ref}
          initial={{ scale: 0.9, y: 50, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 50, opacity: 0 }}
          className={`bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-3xl 
                     shadow-2xl border border-gray-200/50 dark:border-gray-700/50 
                     max-h-[90vh] overflow-y-auto ${sizeClasses[size]} ${className}`}
        >
          {/* Header */}
          <div className="sticky top-0 z-10 bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl 
                         border-b border-gray-200/50 dark:border-gray-700/50 rounded-t-3xl p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-black bg-gradient-to-r from-gray-900 
                            to-gray-700 dark:from-white bg-clip-text text-transparent">
                {title}
              </h2>
              
              {showClose && (
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2 hover:bg-gray-200/50 dark:hover:bg-gray-800/50 
                            rounded-2xl transition-all ml-auto"
                  aria-label="Close modal"
                >
                  <X className="w-6 h-6 text-gray-500 hover:text-gray-700 dark:text-gray-400 
                               dark:hover:text-gray-200" />
                </motion.button>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 max-h-[70vh] overflow-y-auto">
            {loading ? (
              <div className="space-y-6 py-12">
                <div className="flex items-center justify-center">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-12 h-12 border-4 border-gray-200/50 border-t-blue-500 
                              rounded-full"
                  />
                </div>
                <div className="space-y-4">
                  <div className="skeleton h-8 w-3/4 mx-auto" />
                  <div className="skeleton h-6 w-1/2 mx-auto" />
                  <div className="skeleton h-4 w-full" />
                </div>
              </div>
            ) : (
              children
            )}
          </div>

          {/* Footer - Optional */}
          {props.footer && (
            <div className="sticky bottom-0 z-10 bg-white/50 dark:bg-gray-900/50 
                           backdrop-blur-xl border-t border-gray-200/50 
                           dark:border-gray-700/50 rounded-b-3xl p-6 pt-0">
              {props.footer}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
});

Modal.displayName = 'Modal';

export default Modal;