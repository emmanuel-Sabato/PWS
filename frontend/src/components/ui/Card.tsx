"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { forwardRef } from "react";

interface CardProps extends HTMLMotionProps<"div"> {
    variant?: "default" | "glass" | "gradient" | "outlined";
    hover?: boolean;
    glow?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
    (
        {
            variant = "default",
            hover = true,
            glow = false,
            children,
            className = "",
            ...props
        },
        ref
    ) => {
        const baseStyles =
            "rounded-[16px] p-6 transition-all duration-300";

        const variants = {
            default:
                "bg-surface border border-border",
            glass:
                "bg-surface/50 backdrop-blur-xl border border-white/10",
            gradient:
                "bg-gradient-to-br from-surface to-background border border-border",
            outlined:
                "bg-transparent border-2 border-border",
        };

        const hoverStyles = hover
            ? "hover:-translate-y-1 hover:shadow-xl hover:border-primary/30"
            : "";

        const glowStyles = glow
            ? "hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]"
            : "";

        return (
            <motion.div
                ref={ref}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className={`${baseStyles} ${variants[variant]} ${hoverStyles} ${glowStyles} ${className}`}
                {...props}
            >
                {children}
            </motion.div>
        );
    }
);

Card.displayName = "Card";

export default Card;
