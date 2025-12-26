"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
    Github,
    Linkedin,
    Mail,
    Twitter,
    Heart,
    ArrowUp,
} from "lucide-react";

const footerLinks = {
    navigation: [
        { href: "#skills", label: "Skills" },
        { href: "#projects", label: "Projects" },
        { href: "#architecture", label: "Architecture" },
        { href: "#dashboard", label: "Dashboard" },
    ],
    resources: [
        { href: "#blog", label: "Blog" },
        { href: "#about", label: "About" },
        { href: "#contact", label: "Contact" },
        { href: "/resume.pdf", label: "Resume" },
    ],
};

const socialLinks = [
    {
        href: "https://github.com/emmanuel-Sabato",
        icon: Github,
        label: "GitHub",
    },
    {
        href: "https://linkedin.com/in/emmanuelsabato",
        icon: Linkedin,
        label: "LinkedIn",
    },
    {
        href: "https://twitter.com/emmanuelsabato",
        icon: Twitter,
        label: "Twitter",
    },
    {
        href: "mailto:contact@emmanuelsabato.dev",
        icon: Mail,
        label: "Email",
    },
];

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="bg-surface border-t border-border">
            <div className="container-custom">
                {/* Main Footer Content */}
                <div className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="inline-block mb-4">
                            <span className="text-2xl font-bold font-heading">
                                <span className="gradient-text">Emmanuel</span>
                                <span className="text-text-primary"> Sabato</span>
                            </span>
                        </Link>
                        <p className="text-text-muted mb-6 max-w-md">
                            Full-Stack Engineer & System Designer building scalable web and
                            mobile systems. Passionate about creating impactful digital
                            experiences.
                        </p>
                        {/* Social Links */}
                        <div className="flex items-center gap-3">
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="p-2.5 rounded-lg bg-background border border-border text-text-muted hover:text-primary hover:border-primary/50 transition-colors"
                                    aria-label={social.label}
                                >
                                    <social.icon size={18} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div>
                        <h4 className="text-text-primary font-semibold mb-4">Navigation</h4>
                        <ul className="space-y-3">
                            {footerLinks.navigation.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-text-muted hover:text-text-primary transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources Links */}
                    <div>
                        <h4 className="text-text-primary font-semibold mb-4">Resources</h4>
                        <ul className="space-y-3">
                            {footerLinks.resources.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-text-muted hover:text-text-primary transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="py-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-text-muted text-sm flex items-center gap-1">
                        © {new Date().getFullYear()} Emmanuel Sabato. Built with
                        <Heart size={14} className="text-red-500 fill-current" />
                        in Rwanda
                    </p>

                    {/* Scroll to Top Button */}
                    <motion.button
                        onClick={scrollToTop}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors"
                        aria-label="Scroll to top"
                    >
                        <ArrowUp size={18} />
                    </motion.button>
                </div>
            </div>
        </footer>
    );
}
