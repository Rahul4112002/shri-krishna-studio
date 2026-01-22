"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
    { name: "Philosophy", href: "#philosophy" },
    { name: "Process", href: "#process" },
    { name: "Creations", href: "#creations" },
    { name: "Contact", href: "#contact" },
];

export default function FloatingNavbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Show/hide based on scroll direction
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }

            // Increase blur after scrolling
            setScrolled(currentScrollY > 50);
            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.nav
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -100, opacity: 0 }}
                    transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                    className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 px-2 py-2 rounded-full transition-all duration-800 ${scrolled ? "glass-strong" : "glass"
                        }`}
                >
                    <div className="flex items-center gap-1">
                        {/* Logo */}
                        <motion.a
                            href="#"
                            className="px-4 py-2 font-divine text-sm text-divine-gold tracking-widest"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                        >
                            कृष्ण
                        </motion.a>

                        {/* Divider */}
                        <div className="w-px h-6 bg-divine-gold/20" />

                        {/* Nav Items */}
                        <div className="flex items-center gap-1">
                            {navItems.map((item) => (
                                <motion.a
                                    key={item.name}
                                    href={item.href}
                                    className="px-4 py-2 text-sm text-pearl-muted hover:text-pearl-white transition-colors duration-500 font-sans tracking-wide"
                                    whileHover={{ scale: 1.02 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {item.name}
                                </motion.a>
                            ))}
                        </div>

                        {/* Divider */}
                        <div className="w-px h-6 bg-divine-gold/20" />

                        {/* CTA Button */}
                        <motion.a
                            href="#contact"
                            className="ml-1 px-5 py-2 bg-divine-gold/10 hover:bg-divine-gold/20 border border-divine-gold/30 rounded-full text-sm text-divine-gold font-divine tracking-wider transition-all duration-500"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ duration: 0.3 }}
                        >
                            Begin the Journey
                        </motion.a>
                    </div>
                </motion.nav>
            )}
        </AnimatePresence>
    );
}
