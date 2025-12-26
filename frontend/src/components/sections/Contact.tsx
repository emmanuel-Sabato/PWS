"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import {
    Mail,
    Github,
    Linkedin,
    MessageCircle,
    FileText,
    Send,
    CheckCircle,
} from "lucide-react";

const contactLinks = [
    {
        icon: Mail,
        label: "Email",
        value: "contact@emmanuelsabato.dev",
        href: "mailto:contact@emmanuelsabato.dev",
        color: "text-red-400",
        bgColor: "bg-red-400/10",
    },
    {
        icon: Github,
        label: "GitHub",
        value: "@emmanuel-Sabato",
        href: "https://github.com/emmanuel-Sabato",
        color: "text-gray-400",
        bgColor: "bg-gray-400/10",
    },
    {
        icon: Linkedin,
        label: "LinkedIn",
        value: "Emmanuel Sabato",
        href: "https://linkedin.com/in/emmanuelsabato",
        color: "text-blue-400",
        bgColor: "bg-blue-400/10",
    },
    {
        icon: MessageCircle,
        label: "WhatsApp",
        value: "+250 7XX XXX XXX",
        href: "https://wa.me/250700000000",
        color: "text-green-400",
        bgColor: "bg-green-400/10",
    },
];

export default function Contact() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsLoading(false);
        setIsSubmitted(true);
    };

    return (
        <section id="contact" className="section bg-background relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
            </div>

            <div className="container-custom relative z-10">
                <SectionHeader
                    title="Let's build something impactful."
                    subtitle="Have a project in mind or want to discuss opportunities? I'd love to hear from you."
                />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
                    {/* Contact Links */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="text-xl font-semibold text-text-primary mb-8">
                            Get in Touch
                        </h3>
                        <div className="space-y-5">
                            {contactLinks.map((link, index) => (
                                <motion.a
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ x: 5 }}
                                    className="flex items-center gap-5 p-5 rounded-2xl bg-surface/50 border border-border hover:border-primary/30 transition-all group"
                                >
                                    <div className={`p-4 rounded-xl ${link.bgColor} ${link.color}`}>
                                        <link.icon size={22} />
                                    </div>
                                    <div>
                                        <div className="text-sm text-text-muted mb-1">{link.label}</div>
                                        <div className="text-text-primary font-medium group-hover:text-accent transition-colors">
                                            {link.value}
                                        </div>
                                    </div>
                                </motion.a>
                            ))}
                        </div>

                        {/* Resume Download */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="mt-10"
                        >
                            <a
                                href="/resume.pdf"
                                download
                                className="inline-flex items-center gap-3 px-8 py-5 rounded-2xl bg-gradient-to-r from-primary to-blue-500 text-white font-medium hover:shadow-lg hover:shadow-primary/30 transition-all"
                            >
                                <FileText size={22} />
                                Download Resume (PDF)
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h3 className="text-xl font-semibold text-text-primary mb-8">
                            Send a Message
                        </h3>

                        {isSubmitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center justify-center h-80 p-10 rounded-2xl bg-surface/50 border border-border"
                            >
                                <div className="p-5 rounded-full bg-green-400/10 text-green-400 mb-6">
                                    <CheckCircle size={48} />
                                </div>
                                <h4 className="text-2xl font-semibold text-text-primary mb-3">
                                    Message Sent!
                                </h4>
                                <p className="text-text-muted text-center text-lg">
                                    Thanks for reaching out. I'll get back to you as soon as possible.
                                </p>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm text-text-muted mb-3">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            required
                                            className="w-full px-5 py-4 rounded-xl bg-surface border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 transition-colors"
                                            placeholder="Your name"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm text-text-muted mb-3">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            required
                                            className="w-full px-5 py-4 rounded-xl bg-surface border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 transition-colors"
                                            placeholder="your@email.com"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="subject" className="block text-sm text-text-muted mb-3">
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        id="subject"
                                        required
                                        className="w-full px-5 py-4 rounded-xl bg-surface border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 transition-colors"
                                        placeholder="Project inquiry, collaboration, etc."
                                    />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm text-text-muted mb-3">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        required
                                        rows={6}
                                        className="w-full px-5 py-4 rounded-xl bg-surface border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 transition-colors resize-none"
                                        placeholder="Tell me about your project or idea..."
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    variant="primary"
                                    size="lg"
                                    isLoading={isLoading}
                                    rightIcon={<Send size={18} />}
                                    className="w-full"
                                >
                                    Send Message
                                </Button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
