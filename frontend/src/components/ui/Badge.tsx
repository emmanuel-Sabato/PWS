"use client";

import { motion } from "framer-motion";

interface BadgeProps {
    variant?: "default" | "primary" | "accent" | "success" | "warning";
    size?: "sm" | "md";
    children: React.ReactNode;
    className?: string;
}

export default function Badge({
    variant = "default",
    size = "md",
    children,
    className = "",
}: BadgeProps) {
    const variants = {
        default: "bg-surface border border-border text-text-muted",
        primary: "bg-primary/10 border border-primary/30 text-primary",
        accent: "bg-accent/10 border border-accent/30 text-accent",
        success: "bg-green-500/10 border border-green-500/30 text-green-400",
        warning: "bg-amber-500/10 border border-amber-500/30 text-amber-400",
    };

    const sizes = {
        sm: "px-2 py-0.5 text-xs",
        md: "px-3 py-1 text-sm",
    };

    return (
        <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`inline-flex items-center gap-1 rounded-full font-medium ${variants[variant]} ${sizes[size]} ${className}`}
        >
            {children}
        </motion.span>
    );
}
