"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/Button";
import { ArrowRight, Boxes, ChevronDown } from "lucide-react";

const roles = [
    "Full-Stack Engineer",
    "System Designer",
    "Product Builder",
];

export default function Hero() {
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const scrollToSection = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Animated Background */}
            <div className="absolute inset-0">
                {/* Grid Pattern */}
                <div
                    className="absolute inset-0 opacity-[0.02]"
                    style={{
                        backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px),
                             linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
                        backgroundSize: "64px 64px",
                    }}
                />

                {/* Gradient Orbs */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="absolute top-1/3 -left-48 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 2, delay: 0.3, ease: "easeOut" }}
                    className="absolute bottom-1/4 -right-48 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[100px]"
                />
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 2, delay: 0.6 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]"
                />
            </div>

            {/* Content */}
            <div className="container-custom relative z-10 text-center px-6 md:px-8">
                {/* Status Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-surface/60 backdrop-blur-md border border-border mb-12"
                >
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <span className="text-sm text-text-muted font-medium">Available for opportunities</span>
                </motion.div>

                {/* Name */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                    className="mb-8"
                >
                    <span className="block text-text-primary">Emmanuel</span>
                    <span className="block gradient-text">Sabato</span>
                </motion.h1>

                {/* Role Switcher */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="h-12 md:h-14 mb-10 flex items-center justify-center"
                >
                    <AnimatePresence mode="wait">
                        <motion.span
                            key={currentRoleIndex}
                            initial={{ y: 16, opacity: 0, filter: "blur(4px)" }}
                            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                            exit={{ y: -16, opacity: 0, filter: "blur(4px)" }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="text-xl md:text-2xl lg:text-3xl font-medium text-accent"
                        >
                            {roles[currentRoleIndex]}
                        </motion.span>
                    </AnimatePresence>
                </motion.div>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                    className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto mb-14 leading-relaxed"
                >
                    I build scalable web & mobile systems using modern technologies.
                    <span className="hidden md:inline"> Turning complex problems into elegant solutions.</span>
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-5"
                >
                    <Button
                        variant="primary"
                        size="lg"
                        onClick={() => scrollToSection("projects")}
                        rightIcon={<ArrowRight size={18} />}
                    >
                        View Projects
                    </Button>
                    <Button
                        variant="secondary"
                        size="lg"
                        onClick={() => scrollToSection("architecture")}
                        leftIcon={<Boxes size={18} />}
                    >
                        View Architecture
                    </Button>
                </motion.div>

                {/* Tech Stack Preview */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                    className="mt-24 md:mt-32"
                >
                    <p className="text-text-muted text-sm mb-6 font-medium uppercase tracking-wider">
                        Technologies I Work With
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
                        {["React", "Next.js", "TypeScript", "Node.js", "MongoDB", "AWS"].map(
                            (tech, index) => (
                                <motion.span
                                    key={tech}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 1.3 + index * 0.08 }}
                                    className="px-5 py-2.5 text-sm font-medium rounded-full bg-surface/60 backdrop-blur-sm border border-border text-text-muted hover:text-text-primary hover:border-primary/40 transition-all duration-200 cursor-default"
                                >
                                    {tech}
                                </motion.span>
                            )
                        )}
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2"
            >
                <motion.button
                    onClick={() => scrollToSection("skills")}
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="p-2 text-text-muted hover:text-text-primary transition-colors"
                    aria-label="Scroll down"
                >
                    <ChevronDown size={24} />
                </motion.button>
            </motion.div>
        </section>
    );
}
