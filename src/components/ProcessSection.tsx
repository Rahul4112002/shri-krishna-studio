"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

const processSteps = [
    {
        title: "Rhythm",
        subtitle: "Storyboarding",
        description:
            "Every great creation begins with a pulse. We find the rhythm of your story before a single frame is drawn.",
    },
    {
        title: "Flow",
        subtitle: "Animation",
        description:
            "Like water finding its path, our animations flow naturally. Never forced. Always organic.",
    },
    {
        title: "Harmony",
        subtitle: "Sound & Motion",
        description:
            "When visuals and sound breathe together, magic emerges. We orchestrate this sacred union.",
    },
    {
        title: "Balance",
        subtitle: "Design Systems",
        description:
            "The universe maintains perfect equilibrium. So do our design systems — scalable, elegant, eternal.",
    },
];

function ProcessStep({
    step,
    index,
}: {
    step: (typeof processSteps)[0];
    index: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-20% 0px -20% 0px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
            transition={{
                duration: 1.2,
                delay: 0.2,
                ease: [0.25, 0.1, 0.25, 1],
            }}
            className={`flex flex-col items-center text-center max-w-2xl mx-auto py-32 ${index % 2 === 0 ? "lg:items-start lg:text-left" : "lg:items-end lg:text-right"
                }`}
        >
            {/* Step Number */}
            <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-divine-gold/30 font-divine text-6xl mb-6"
            >
                0{index + 1}
            </motion.span>

            {/* Subtitle */}
            <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-peacock-light text-sm tracking-[0.2em] uppercase mb-4"
            >
                {step.subtitle}
            </motion.span>

            {/* Title */}
            <motion.h3
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 1, delay: 0.6 }}
                className="font-divine text-5xl md:text-6xl lg:text-7xl text-gradient-gold mb-8"
            >
                {step.title}
            </motion.h3>

            {/* Description */}
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="text-lg md:text-xl text-pearl-soft/70 font-light leading-relaxed max-w-lg"
            >
                {step.description}
            </motion.p>
        </motion.div>
    );
}

export default function ProcessSection() {
    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const videoOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 0.3, 0.3, 0]);

    return (
        <section
            ref={sectionRef}
            id="process"
            className="relative min-h-screen w-full overflow-hidden bg-cosmic-midnight"
        >
            {/* Background Video */}
            <motion.div
                style={{ opacity: videoOpacity }}
                className="fixed inset-0 pointer-events-none"
            >
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src="/videos/middle/krishna-flute-waterfall.mp4" type="video/mp4" />
                </video>
                <div className="video-overlay-dark" />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 lg:px-12">
                {/* Section Header */}
                <div className="pt-32 pb-16 text-center">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
                        className="text-peacock-light text-sm tracking-[0.3em] uppercase mb-6"
                    >
                        Our Process
                    </motion.p>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                        className="font-divine text-3xl md:text-4xl lg:text-5xl text-pearl-white max-w-3xl mx-auto leading-relaxed"
                    >
                        Creation is not forced.
                        <br />
                        <span className="text-pearl-soft/60">It flows. Like music. Like water.</span>
                    </motion.h2>
                </div>

                {/* Process Steps */}
                <div className="space-y-8">
                    {processSteps.map((step, index) => (
                        <ProcessStep key={step.title} step={step} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
