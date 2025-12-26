"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import Badge from "@/components/ui/Badge";
import { skillCategories } from "@/data/skills";

export default function Skills() {
    const [activeTab, setActiveTab] = useState(skillCategories[0].id);
    const activeCategory = skillCategories.find((c) => c.id === activeTab)!;

    return (
        <section id="skills" className="section bg-background relative">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px]" />
            </div>

            <div className="container-custom relative z-10">
                <SectionHeader
                    title="Skills as a System"
                    subtitle="An integrated system of expertise, not just a list of tools"
                />

                {/* Tab Navigation */}
                <div className="flex flex-wrap justify-center gap-3 mb-16">
                    {skillCategories.map((category) => (
                        <motion.button
                            key={category.id}
                            onClick={() => setActiveTab(category.id)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`relative px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 ${activeTab === category.id
                                    ? "text-white"
                                    : "text-text-muted hover:text-text-primary bg-surface border border-border hover:border-primary/40"
                                }`}
                        >
                            {activeTab === category.id && (
                                <motion.div
                                    layoutId="activeSkillTab"
                                    className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full"
                                    transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                                />
                            )}
                            <span className="relative z-10 flex items-center gap-2">
                                <span className="text-base">{category.icon}</span>
                                <span className="hidden sm:inline">{category.title}</span>
                            </span>
                        </motion.button>
                    ))}
                </div>

                {/* Tab Content */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                    >
                        {/* Category Description */}
                        <p className="text-center text-text-muted mb-12 max-w-2xl mx-auto text-lg">
                            {activeCategory.description}
                        </p>

                        {/* Skills Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {activeCategory.skills.map((skill, index) => (
                                <motion.div
                                    key={skill.name}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.06, duration: 0.4 }}
                                    className="group p-7 rounded-2xl bg-surface border border-border hover:border-primary/30 transition-all duration-300"
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <h4 className="text-lg font-semibold text-text-primary group-hover:text-accent transition-colors">
                                            {skill.name}
                                        </h4>
                                        <Badge
                                            variant={
                                                skill.level === "Expert"
                                                    ? "accent"
                                                    : skill.level === "Advanced"
                                                        ? "primary"
                                                        : "default"
                                            }
                                            size="sm"
                                        >
                                            {skill.level}
                                        </Badge>
                                    </div>
                                    <p className="text-sm text-text-muted mb-3">
                                        {skill.experience}
                                    </p>
                                    {skill.projectRef && (
                                        <p className="text-sm text-text-muted/70">
                                            Used in: <span className="text-primary/80">{skill.projectRef}</span>
                                        </p>
                                    )}

                                    {/* Progress indicator */}
                                    <div className="mt-5 h-1.5 bg-background rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{
                                                width: skill.level === "Expert" ? "100%" : skill.level === "Advanced" ? "75%" : "50%"
                                            }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.8, delay: index * 0.06, ease: "easeOut" }}
                                            className="h-full bg-gradient-to-r from-primary to-accent"
                                        />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
