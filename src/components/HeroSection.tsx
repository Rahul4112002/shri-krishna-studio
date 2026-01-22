"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function HeroSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });

    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
    const textY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

    return (
        <section
            ref={sectionRef}
            id="philosophy"
            className="relative h-screen w-full overflow-hidden"
        >
            {/* Background Video */}
            <motion.div
                style={{ scale }}
                className="absolute inset-0"
            >
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src="/videos/hero/krishna-cosmic-ascent.mp4" type="video/mp4" />
                </video>

                {/* Dark Overlay with Gradient */}
                <div className="video-overlay" />
            </motion.div>

            {/* Cosmic HUD Rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="cosmic-ring w-[600px] h-[600px] opacity-20" />
                <div className="cosmic-ring-reverse w-[800px] h-[800px] absolute opacity-10" />
                <div className="cosmic-ring w-[1000px] h-[1000px] absolute opacity-5" />
            </div>

            {/* Content */}
            <motion.div
                style={{ y: textY, opacity }}
                className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center"
            >
                {/* Live Creation Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1.5 }}
                    className="live-indicator mb-12"
                >
                    <span className="live-dot" />
                    <span>Live Creation</span>
                </motion.div>

                {/* Main Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
                    className="font-divine text-6xl md:text-8xl lg:text-9xl text-gradient-gold tracking-widest mb-6"
                >
                    KRISHNA
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
                    className="font-divine text-lg md:text-xl lg:text-2xl text-divine-gold/80 tracking-[0.3em] uppercase mb-8"
                >
                    The Eternal Motion
                </motion.p>

                {/* Divider */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.9, duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
                    className="divider-gold mb-10"
                />

                {/* Tagline */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
                    className="max-w-2xl space-y-2"
                >
                    <p className="text-lg md:text-xl text-pearl-soft/80 font-sans font-light leading-relaxed">
                        Where rhythm becomes creation.
                    </p>
                    <p className="text-lg md:text-xl text-pearl-soft/60 font-sans font-light leading-relaxed">
                        Where divinity meets animation.
                    </p>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
                    className="flex flex-col sm:flex-row gap-4 mt-16"
                >
                    <a href="#process" className="btn-divine">
                        <span>Explore the Flow</span>
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M19 14l-7 7m0 0l-7-7m7 7V3"
                            />
                        </svg>
                    </a>
                    <a
                        href="#philosophy"
                        className="px-8 py-4 text-sm font-divine tracking-widest text-pearl-muted hover:text-pearl-white border border-pearl-muted/20 hover:border-pearl-muted/40 transition-all duration-800 uppercase"
                    >
                        <span>Our Philosophy</span>
                    </a>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="w-6 h-10 border border-divine-gold/30 rounded-full flex justify-center"
                >
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                        className="w-1 h-2 bg-divine-gold/50 rounded-full mt-2"
                    />
                </motion.div>
            </motion.div>
        </section>
    );
}
