"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import Badge from "@/components/ui/Badge";
import { featuredProjects } from "@/data/projects";
import { ExternalLink, Github, ArrowRight } from "lucide-react";

export default function Projects() {
    return (
        <section id="projects" className="section bg-surface/30 relative">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px]" />
            </div>

            <div className="container-custom relative z-10">
                <SectionHeader
                    title="Featured Projects"
                    subtitle="Case studies of systems I've designed and built"
                />

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {featuredProjects.map((project, index) => (
                        <motion.article
                            key={project.id}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
                            className="group"
                        >
                            <div className="relative h-full p-8 rounded-2xl bg-background border border-border hover:border-primary/30 transition-all duration-300">
                                {/* Category Badge */}
                                <div className="absolute top-6 right-6 z-10">
                                    <Badge
                                        variant={
                                            project.category === "saas"
                                                ? "accent"
                                                : project.category === "mobile"
                                                    ? "primary"
                                                    : "default"
                                        }
                                        size="sm"
                                    >
                                        {project.category}
                                    </Badge>
                                </div>

                                {/* Project Image Placeholder */}
                                <div className="relative h-48 mb-7 rounded-xl bg-gradient-to-br from-surface to-background overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                                        <span className="text-6xl font-bold text-white/10 group-hover:text-white/20 transition-colors select-none">
                                            {project.title.charAt(0)}
                                        </span>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>

                                {/* Content */}
                                <div className="space-y-4">
                                    <h3 className="text-xl font-semibold text-text-primary group-hover:text-accent transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-base text-text-muted line-clamp-2 leading-relaxed">
                                        {project.shortDescription}
                                    </p>

                                    {/* Tech Stack */}
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {project.techStack.slice(0, 4).map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1.5 text-sm rounded-lg bg-surface text-text-muted border border-border"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                        {project.techStack.length > 4 && (
                                            <span className="px-3 py-1.5 text-sm rounded-lg bg-surface text-text-muted border border-border">
                                                +{project.techStack.length - 4}
                                            </span>
                                        )}
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-4 pt-4">
                                        <Link
                                            href={`/projects/${project.slug}`}
                                            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent transition-colors group/link"
                                        >
                                            View Case Study
                                            <ArrowRight size={14} className="group-hover/link:translate-x-0.5 transition-transform" />
                                        </Link>
                                        <div className="flex-1" />
                                        {project.liveUrl && (
                                            <a
                                                href={project.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface transition-all"
                                                aria-label="Live Demo"
                                            >
                                                <ExternalLink size={18} />
                                            </a>
                                        )}
                                        {project.githubUrl && (
                                            <a
                                                href={project.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface transition-all"
                                                aria-label="GitHub"
                                            >
                                                <Github size={18} />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* View All Projects CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-center mt-16"
                >
                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-surface border border-border text-text-primary font-medium hover:border-primary/40 hover:shadow-lg transition-all"
                    >
                        View All Projects
                        <ArrowRight size={18} />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
