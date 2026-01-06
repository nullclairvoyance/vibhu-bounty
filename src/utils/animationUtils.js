/**
 * Animation Utilities for AERO Dashboard
 * 
 * Shared motion presets for consistent animations across components.
 * Uses Framer Motion for performant, declarative animations.
 */

// Easing functions
export const easings = {
    easeOutExpo: [0.16, 1, 0.3, 1],
    easeOutQuart: [0.25, 1, 0.5, 1],
    easeInOutQuart: [0.76, 0, 0.24, 1],
    spring: { type: "spring", stiffness: 300, damping: 30 }
};

// Fade in from bottom (cards, sections)
export const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: easings.easeOutExpo }
};

// Fade in from left (table rows, list items)
export const fadeInLeft = {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.4, ease: easings.easeOutQuart }
};

// Scale up (icons, badges)
export const scaleIn = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.3, ease: easings.easeOutQuart }
};

// Stagger children (grids, lists)
export const staggerContainer = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1
        }
    }
};

// Fast stagger for table rows
export const staggerFast = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.05,
            delayChildren: 0.05
        }
    }
};

// Hover effects
export const hoverScale = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.2 }
};

export const hoverGlow = {
    whileHover: {
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3), 0 0 60px rgba(99, 102, 241, 0.15)"
    },
    transition: { duration: 0.3 }
};

// Chart reveal (for Recharts containers)
export const chartReveal = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.8, ease: easings.easeOutExpo, delay: 0.2 }
};

// Number counter animation hook
export const useCountUp = (end, duration = 2000) => {
    // This is a simple counter - Framer Motion's useSpring is better
    // but this works without extra hooks
    return {
        initial: 0,
        animate: end,
        transition: { duration: duration / 1000, ease: "easeOut" }
    };
};

// Viewport animation settings
export const viewportOnce = {
    viewport: { once: true, margin: "-50px" }
};

// Combined preset for cards
export const cardAnimation = {
    ...fadeInUp,
    ...hoverScale,
    ...viewportOnce
};

// Combined preset for sections
export const sectionAnimation = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: easings.easeOutExpo },
    viewport: { once: true, margin: "-100px" }
};
