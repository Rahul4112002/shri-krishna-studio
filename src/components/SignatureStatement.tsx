"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function SignatureStatement() {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-30% 0px -30% 0px" });

    return (
        <section
            ref={ref}
            id="creations"
            className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-cosmic-deep"
        >
            {/* Subtle Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-cosmic-midnight via-cosmic-deep to-cosmic-midnight" />

            {/* Very Subtle Texture Overlay */}
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: `radial-gradient(circle at 50% 50%, rgba(201, 168, 76, 0.1) 0%, transparent 50%)`,
                }}
            />

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 py-32 text-center">
                {/* Sanskrit Divider */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 1.5 }}
                    className="divider-sanskrit mb-16"
                >
                    <span className="text-divine-gold/40 font-divine text-sm tracking-widest">
                        ॐ
                    </span>
                </motion.div>

                {/* Main Statement */}
                <motion.blockquote
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                    transition={{ duration: 1.5, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    className="max-w-4xl mx-auto"
                >
                    <p className="font-divine text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-divine-gold leading-relaxed tracking-wide">
                        We do not animate.
                    </p>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                        transition={{ duration: 1.5, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                        className="font-divine text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-divine-gold/70 leading-relaxed tracking-wide mt-4"
                    >
                        We allow motion to reveal itself.
                    </motion.p>
                </motion.blockquote>

                {/* Small Attribution */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 1.5, delay: 1 }}
                    className="mt-16 text-pearl-muted/50 text-sm tracking-[0.2em] uppercase"
                >
                    — Studio Philosophy
                </motion.p>

                {/* Bottom Sanskrit Divider */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 1.5, delay: 1.2 }}
                    className="divider-sanskrit mt-16"
                >
                    <span className="text-divine-gold/40 font-divine text-sm tracking-widest">
                        ॐ
                    </span>
                </motion.div>
            </div>
        </section>
    );
}
