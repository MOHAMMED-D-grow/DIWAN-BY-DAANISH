import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

export type TurnDirection = 'next' | 'prev';

interface PageTurnWrapperProps {
  /** Unique key representing the current page/folio/view */
  pageKey: string;
  /** Direction of the page turn ('next' = right-to-left page turn, 'prev' = left-to-right page turn) */
  direction?: TurnDirection;
  /** Whether dark vellum mode is active (adjusts turning leaf texture) */
  darkMode?: boolean;
  /** Optional className for the wrapper container */
  className?: string;
  children: React.ReactNode;
}

/**
 * Reusable 3D Book Page-Turn Transition Wrapper.
 * Renders a realistic 3D hinged page turn (with a sweeping parchment leaf
 * and spine shadow) whenever `pageKey` changes.
 */
export const PageTurnWrapper: React.FC<PageTurnWrapperProps> = ({
  pageKey,
  direction = 'next',
  darkMode = false,
  className = '',
  children,
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div key={pageKey} className={className}>
        {children}
      </div>
    );
  }

  const isNext = direction === 'next';

  return (
    <div
      className={`relative perspective-2000 ${className}`}
      style={{ perspective: '2400px' }}
    >
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div
          key={pageKey}
          custom={direction}
          initial={{
            opacity: 0,
            rotateY: isNext ? 72 : -72,
            scale: 0.985,
          }}
          animate={{
            opacity: 1,
            rotateY: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            rotateY: isNext ? -78 : 78,
            scale: 0.985,
          }}
          transition={{
            duration: 0.58,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            transformStyle: 'preserve-3d',
            transformOrigin: isNext ? 'left center' : 'right center',
          }}
          className="relative w-full"
        >
          {/* Moving Page-Curl Shadow Overlay That Fades Out As the Page Settles Flat */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.65 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0.7 }}
            transition={{ duration: 0.55, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0 z-30 rounded-sm"
            style={{
              background: isNext
                ? 'linear-gradient(90deg, rgba(15, 9, 5, 0.55) 0%, rgba(36, 22, 12, 0.25) 45%, rgba(0, 0, 0, 0) 100%)'
                : 'linear-gradient(270deg, rgba(15, 9, 5, 0.55) 0%, rgba(36, 22, 12, 0.25) 45%, rgba(0, 0, 0, 0) 100%)',
            }}
          />

          {/* Decorative 3D Turning Parchment Leaf Edge Sweep */}
          <motion.div
            aria-hidden="true"
            initial={{
              opacity: 0.85,
              rotateY: isNext ? 0 : -180,
            }}
            animate={{
              opacity: 0,
              rotateY: isNext ? -155 : 0,
            }}
            transition={{
              duration: 0.56,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
            }}
            className={`pointer-events-none absolute inset-y-1 right-1 w-1/2 z-40 hidden lg:block rounded-r-sm border border-[#7A5B37]/50 shadow-2xl ${
              darkMode ? 'parchment-dark' : 'parchment-light'
            }`}
          />

          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
