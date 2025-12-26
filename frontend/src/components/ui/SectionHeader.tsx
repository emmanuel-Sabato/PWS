"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    gradient?: boolean;
    centered?: boolean;
    className?: string;
}

export default function SectionHeader({
    title,
    subtitle,
    gradient = true,
    centered = true,
    className = "",
}: SectionHeaderProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={`mb-14 ${centered ? "text-center" : ""} ${className}`}
        >
            <h2
                className={`text-3xl md:text-4xl font-bold mb-4 ${gradient ? "gradient-text" : "text-text-primary"
                    }`}
            >
                {title}
            </h2>
            {subtitle && (
                <p className="text-text-muted text-base md:text-lg max-w-xl mx-auto leading-relaxed">
                    {subtitle}
                </p>
            )}
            {/* Animated underline */}
            <motion.div
                initial={{ width: 0, opacity: 0 }}
                whileInView={{ width: centered ? "64px" : "48px", opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                className={`h-1 bg-gradient-to-r from-primary to-accent rounded-full mt-6 ${centered ? "mx-auto" : ""
                    }`}
            />
        </motion.div>
    );
}
