"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const socialLinks = [
    { name: "Instagram", href: "#" },
    { name: "Behance", href: "#" },
    { name: "Dribbble", href: "#" },
    { name: "LinkedIn", href: "#" },
];

export default function Footer() {
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(contentRef, { once: true, margin: "-20%" });

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end end"],
    });

    const videoScale = useTransform(scrollYProgress, [0, 1], [1.2, 1]);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

    return (
        <footer
            ref={sectionRef}
            id="contact"
            className="relative min-h-screen w-full overflow-hidden"
        >
            {/* Background Video with Slow Zoom Out */}
            <motion.div
                style={{ scale: videoScale }}
                className="absolute inset-0"
            >
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src="/videos/footer/krishna-eternal-stillness.mp4" type="video/mp4" />
                </video>

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-cosmic-midnight via-cosmic-midnight/80 to-cosmic-midnight/40" />
            </motion.div>

            {/* Content */}
            <motion.div
                ref={contentRef}
                style={{ opacity: contentOpacity }}
                className="relative z-10 min-h-screen flex flex-col items-center justify-end pb-16 px-6"
            >
                {/* Main CTA Section */}
                <div className="text-center mb-20">
                    {/* Sanskrit Divider */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        className="divider-sanskrit mb-12"
                    >
                        <span className="text-divine-gold/40 font-divine text-lg">✦</span>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ duration: 1.2, delay: 0.2 }}
                        className="text-peacock-light text-sm tracking-[0.3em] uppercase mb-6"
                    >
                        Begin Your Journey
                    </motion.p>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                        transition={{ duration: 1.2, delay: 0.4 }}
                        className="font-divine text-4xl md:text-5xl lg:text-6xl text-pearl-white mb-8"
                    >
                        Let us create something
                        <br />
                        <span className="text-gradient-gold">timeless.</span>
                    </motion.h2>

                    <motion.a
                        href="mailto:studio@krishna-motion.com"
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="btn-divine inline-flex"
                    >
                        <span>Start a Conversation</span>
                    </motion.a>
                </div>

                {/* Footer Bottom */}
                <div className="w-full max-w-6xl mx-auto">
                    {/* Divider Line */}
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                        transition={{ duration: 1.2, delay: 0.8 }}
                        className="w-full h-px bg-gradient-to-r from-transparent via-divine-gold/30 to-transparent mb-12"
                    />

                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        {/* Studio Info */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                            transition={{ duration: 1, delay: 1 }}
                            className="text-center md:text-left"
                        >
                            <h3 className="font-divine text-xl text-divine-gold tracking-widest mb-2">
                                कृष्ण
                            </h3>
                            <p className="text-pearl-muted/60 text-sm">
                                Eternal Motion Studio
                            </p>
                        </motion.div>

                        {/* Social Links */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                            transition={{ duration: 1, delay: 1.1 }}
                            className="flex items-center gap-8"
                        >
                            {socialLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-pearl-muted/50 hover:text-pearl-white text-sm tracking-wide transition-colors duration-500"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </motion.div>

                        {/* Contact Email */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                            transition={{ duration: 1, delay: 1.2 }}
                            className="text-center md:text-right"
                        >
                            <a
                                href="mailto:studio@krishna-motion.com"
                                className="text-pearl-muted/60 hover:text-divine-gold text-sm transition-colors duration-500"
                            >
                                studio@krishna-motion.com
                            </a>
                        </motion.div>
                    </div>

                    {/* Copyright */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: 1, delay: 1.4 }}
                        className="text-center text-pearl-muted/30 text-xs mt-12 tracking-wider"
                    >
                        © 2024 Krishna Eternal Motion Studio. All rights reserved.
                    </motion.p>
                </div>
            </motion.div>
        </footer>
    );
}
