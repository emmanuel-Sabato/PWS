"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import Badge from "@/components/ui/Badge";
import { Calendar, Clock, ArrowRight, Search } from "lucide-react";

const blogPosts = [
    {
        id: "1",
        slug: "building-offline-first-mobile-apps",
        title: "Building Offline-First Mobile Apps with React Native & SQLite",
        excerpt: "A comprehensive guide to creating mobile applications that work seamlessly without internet connectivity, featuring sync strategies and conflict resolution.",
        category: "Mobile Development",
        readTime: "12 min read",
        publishedAt: "2024-12-20",
        featured: true,
    },
    {
        id: "2",
        slug: "system-design-for-scalable-web-apps",
        title: "System Design Principles for Scalable Web Applications",
        excerpt: "Learn the architectural patterns and best practices I use to build web applications that can scale to millions of users.",
        category: "System Design",
        readTime: "15 min read",
        publishedAt: "2024-12-15",
        featured: true,
    },
    {
        id: "3",
        slug: "jwt-authentication-best-practices",
        title: "JWT Authentication: Security Best Practices in 2024",
        excerpt: "Deep dive into implementing secure JWT-based authentication with refresh token rotation and proper token storage.",
        category: "Security",
        readTime: "10 min read",
        publishedAt: "2024-12-10",
        featured: false,
    },
    {
        id: "4",
        slug: "nextjs-performance-optimization",
        title: "Next.js Performance Optimization Techniques",
        excerpt: "Practical strategies to achieve 90+ Lighthouse scores and lightning-fast page loads in your Next.js applications.",
        category: "Performance",
        readTime: "8 min read",
        publishedAt: "2024-12-05",
        featured: false,
    },
];

const categories = ["All", "System Design", "Mobile Development", "Security", "Performance"];

export default function Blog() {
    return (
        <section id="blog" className="section bg-background relative">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary/5 rounded-full blur-[100px]" />
            </div>

            <div className="container-custom relative z-10">
                <SectionHeader
                    title="Knowledge & Insights"
                    subtitle="Sharing what I learn about building scalable systems"
                />

                {/* Search and Filters */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
                    <div className="flex flex-wrap justify-center gap-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${category === "All"
                                        ? "bg-primary text-white"
                                        : "bg-surface text-text-muted hover:text-text-primary border border-border hover:border-primary/50"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                    <div className="relative">
                        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                        <input
                            type="text"
                            placeholder="Search articles..."
                            className="pl-10 pr-4 py-2 rounded-lg bg-surface border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 w-full sm:w-64"
                        />
                    </div>
                </div>

                {/* Featured Posts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    {blogPosts
                        .filter((post) => post.featured)
                        .map((post, index) => (
                            <motion.article
                                key={post.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                className="group"
                            >
                                <Link href={`/blog/${post.slug}`}>
                                    <div className="h-full p-6 rounded-2xl bg-surface/50 border border-border hover:border-primary/30 transition-all duration-300">
                                        <div className="flex items-center gap-3 mb-4">
                                            <Badge variant="primary">{post.category}</Badge>
                                            <span className="text-xs text-text-muted flex items-center gap-1">
                                                <Clock size={12} />
                                                {post.readTime}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-accent transition-colors">
                                            {post.title}
                                        </h3>
                                        <p className="text-text-muted mb-4 line-clamp-2">
                                            {post.excerpt}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs text-text-muted flex items-center gap-1">
                                                <Calendar size={12} />
                                                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                                                    month: "short",
                                                    day: "numeric",
                                                    year: "numeric",
                                                })}
                                            </span>
                                            <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                                                Read more
                                                <ArrowRight size={14} />
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </motion.article>
                        ))}
                </div>

                {/* Recent Posts */}
                <div className="space-y-4">
                    {blogPosts
                        .filter((post) => !post.featured)
                        .map((post, index) => (
                            <motion.article
                                key={post.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group"
                            >
                                <Link href={`/blog/${post.slug}`}>
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-surface/30 border border-border hover:border-primary/30 transition-all">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <Badge variant="default" size="sm">{post.category}</Badge>
                                                <span className="text-xs text-text-muted">{post.readTime}</span>
                                            </div>
                                            <h4 className="text-lg font-semibold text-text-primary group-hover:text-accent transition-colors">
                                                {post.title}
                                            </h4>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="text-xs text-text-muted">
                                                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                                                    month: "short",
                                                    day: "numeric",
                                                })}
                                            </span>
                                            <ArrowRight size={16} className="text-text-muted group-hover:text-primary transition-colors" />
                                        </div>
                                    </div>
                                </Link>
                            </motion.article>
                        ))}
                </div>

                {/* View All CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mt-10"
                >
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface border border-border text-text-primary font-medium hover:border-primary/50 transition-all"
                    >
                        View All Articles
                        <ArrowRight size={18} />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
