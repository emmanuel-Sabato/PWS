"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import { Target, Lightbulb, Users, TrendingUp } from "lucide-react";

const focusAreas = [
    {
        icon: Target,
        title: "Problem Solving",
        description: "Breaking down complex challenges into elegant, maintainable solutions",
        color: "text-primary",
        bgColor: "bg-primary/10",
    },
    {
        icon: Lightbulb,
        title: "System Thinking",
        description: "Designing architectures that scale and evolve with business needs",
        color: "text-accent",
        bgColor: "bg-accent/10",
    },
    {
        icon: Users,
        title: "Leadership",
        description: "Guiding teams to deliver high-quality software on time",
        color: "text-violet-400",
        bgColor: "bg-violet-400/10",
    },
    {
        icon: TrendingUp,
        title: "Continuous Learning",
        description: "Always exploring new technologies and best practices",
        color: "text-emerald-400",
        bgColor: "bg-emerald-400/10",
    },
];

export default function About() {
    return (
        <section id="about" className="section bg-surface/30 relative">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px]" />
            </div>

            <div className="container-custom relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
                    {/* Left Side - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <SectionHeader
                            title="About Me"
                            subtitle=""
                            centered={false}
                        />

                        <div className="space-y-6 text-text-muted text-lg leading-relaxed">
                            <p>
                                I'm a <span className="text-text-primary font-medium">Full-Stack Engineer</span> based in Rwanda,
                                passionate about building systems that solve real problems.
                            </p>
                            <p>
                                My approach combines <span className="text-accent">technical excellence</span> with
                                <span className="text-primary"> product thinking</span>. I don't just write code—I design
                                solutions that are scalable, maintainable, and deliver real value.
                            </p>
                            <p>
                                I specialize in modern web and mobile development, with expertise spanning from
                                frontend interfaces to backend architectures and cloud infrastructure.
                            </p>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-3 gap-6 mt-12">
                            {[
                                { value: "3+", label: "Years Experience" },
                                { value: "20+", label: "Projects Built" },
                                { value: "10+", label: "Happy Clients" },
                            ].map((stat, index) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="text-center p-6 rounded-2xl bg-background border border-border"
                                >
                                    <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                                        {stat.value}
                                    </div>
                                    <div className="text-sm text-text-muted">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Side - Focus Areas */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                    >
                        {focusAreas.map((area, index) => (
                            <motion.div
                                key={area.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 + index * 0.1 }}
                                className="group p-7 rounded-2xl bg-background border border-border hover:border-primary/30 transition-all duration-300"
                            >
                                <div className={`inline-flex p-4 rounded-xl ${area.bgColor} ${area.color} mb-5`}>
                                    <area.icon size={26} />
                                </div>
                                <h4 className="text-lg font-semibold text-text-primary mb-3 group-hover:text-accent transition-colors">
                                    {area.title}
                                </h4>
                                <p className="text-base text-text-muted leading-relaxed">
                                    {area.description}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
