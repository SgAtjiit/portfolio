// Framer Motion Animation Variants - Smooth & Elegant
export const ANIMATION_VARIANTS = {
    // Fade in from bottom with spring
    fadeInUp: {
        initial: { opacity: 0, y: 40 },
        animate: { opacity: 1, y: 0 },
        transition: {
            type: "spring",
            stiffness: 100,
            damping: 20,
            duration: 0.8
        }
    },

    // Stagger animation for list items - smoother with spring
    staggerItem: (index: number) => ({
        initial: { opacity: 0, y: 30, scale: 0.95 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: {
            opacity: 0,
            scale: 0.9,
            y: -20,
            transition: { duration: 0.3, ease: "easeOut" }
        },
        transition: {
            type: "spring",
            stiffness: 120,
            damping: 20,
            delay: index * 0.08,
            duration: 0.5
        }
    }),

    // Card hover effect - smooth lift
    cardHover: {
        y: -8,
        transition: {
            type: "spring",
            stiffness: 400,
            damping: 25
        }
    },

    // Theme toggle icon rotation
    iconRotate: {
        sun: {
            initial: { rotate: 90, opacity: 0, scale: 0.5 },
            animate: { rotate: 0, opacity: 1, scale: 1 },
            exit: { rotate: -90, opacity: 0, scale: 0.5 },
            transition: { type: "spring", stiffness: 200, damping: 15 }
        },
        moon: {
            initial: { rotate: -90, opacity: 0, scale: 0.5 },
            animate: { rotate: 0, opacity: 1, scale: 1 },
            exit: { rotate: 90, opacity: 0, scale: 0.5 },
            transition: { type: "spring", stiffness: 200, damping: 15 }
        }
    },

    // Navbar slide animation
    navSlide: {
        hidden: { y: -100 },
        visible: { y: 0 }
    },

    // Container stagger for children
    staggerContainer: {
        initial: {},
        animate: {
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1
            }
        }
    },

    // Smooth scale on hover
    scaleOnHover: {
        whileHover: { scale: 1.02 },
        whileTap: { scale: 0.98 },
        transition: { type: "spring", stiffness: 400, damping: 17 }
    },

    // Layout transition config
    layoutSpring: {
        type: "spring",
        stiffness: 350,
        damping: 30
    }
};

// Smooth scroll utility
export const scrollConfig = {
    smooth: true,
    duration: 800,
    ease: [0.25, 0.1, 0.25, 1]
};
