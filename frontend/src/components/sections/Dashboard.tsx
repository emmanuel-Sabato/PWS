"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import {
    GitCommit,
    Code,
    FolderKanban,
    BookOpen,
    Wifi,
    Activity,
    TrendingUp,
    Clock,
} from "lucide-react";

const dashboardCards = [
    {
        id: "commits",
        title: "GitHub Activity",
        value: "127",
        label: "commits this month",
        icon: GitCommit,
        color: "text-emerald-400",
        bgColor: "bg-emerald-400/10",
        trend: "+12%",
        trendUp: true,
    },
    {
        id: "technologies",
        title: "Technologies",
        value: "15+",
        label: "tools in active use",
        icon: Code,
        color: "text-blue-400",
        bgColor: "bg-blue-400/10",
    },
    {
        id: "projects",
        title: "Active Projects",
        value: "4",
        label: "in development",
        icon: FolderKanban,
        color: "text-violet-400",
        bgColor: "bg-violet-400/10",
    },
    {
        id: "learning",
        title: "Learning Focus",
        value: "Rust",
        label: "current exploration",
        icon: BookOpen,
        color: "text-amber-400",
        bgColor: "bg-amber-400/10",
    },
];

const recentActivity = [
    { action: "Pushed to", target: "PWE/frontend", time: "2 hours ago" },
    { action: "Merged PR in", target: "F-D-CENTER", time: "5 hours ago" },
    { action: "Created issue in", target: "CBHP-App", time: "1 day ago" },
    { action: "Deployed", target: "Kipharma-Website", time: "2 days ago" },
];

const techStack = [
    { name: "React", usage: 95 },
    { name: "Next.js", usage: 90 },
    { name: "TypeScript", usage: 85 },
    { name: "Node.js", usage: 80 },
    { name: "MongoDB", usage: 75 },
    { name: "TailwindCSS", usage: 95 },
];

export default function Dashboard() {
    return (
        <section id="dashboard" className="section bg-surface/30 relative">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] -translate-y-1/2" />
            </div>

            <div className="container-custom relative z-10">
                <SectionHeader
                    title="Live Dashboard"
                    subtitle="Real-time insights into my development activity"
                />

                {/* Online Status */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-center gap-3 mb-12"
                >
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                    </span>
                    <span className="text-base text-text-muted font-medium">
                        <Wifi size={16} className="inline-block mr-2 opacity-60" />
                        Online • Last active: Just now
                    </span>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    {dashboardCards.map((card, index) => (
                        <motion.div
                            key={card.id}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08, duration: 0.4 }}
                            className="p-7 rounded-2xl bg-background border border-border hover:border-primary/30 transition-all duration-300"
                        >
                            <div className="flex items-start justify-between mb-5">
                                <div className={`p-3 rounded-xl ${card.bgColor} ${card.color}`}>
                                    <card.icon size={20} />
                                </div>
                                {card.trend && (
                                    <div className={`flex items-center gap-1 text-sm font-medium ${card.trendUp ? "text-emerald-400" : "text-red-400"}`}>
                                        <TrendingUp size={14} />
                                        {card.trend}
                                    </div>
                                )}
                            </div>
                            <div className="text-3xl md:text-4xl font-bold text-text-primary mb-2">
                                {card.value}
                            </div>
                            <div className="text-sm text-text-muted">{card.label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Tech Usage */}
                    <motion.div
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="p-8 rounded-2xl bg-background border border-border"
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 rounded-xl bg-primary/10 text-primary">
                                <Activity size={20} />
                            </div>
                            <h3 className="text-lg font-semibold text-text-primary">
                                Technology Usage
                            </h3>
                        </div>
                        <div className="space-y-5">
                            {techStack.map((tech, index) => (
                                <div key={tech.name}>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-base text-text-primary font-medium">{tech.name}</span>
                                        <span className="text-sm text-text-muted">{tech.usage}%</span>
                                    </div>
                                    <div className="h-2 bg-surface rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${tech.usage}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.8, delay: index * 0.08, ease: "easeOut" }}
                                            className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Recent Activity */}
                    <motion.div
                        initial={{ opacity: 0, x: 16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="p-8 rounded-2xl bg-background border border-border"
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-3 rounded-xl bg-accent/10 text-accent">
                                <Clock size={20} />
                            </div>
                            <h3 className="text-lg font-semibold text-text-primary">
                                Recent Activity
                            </h3>
                        </div>
                        <div className="space-y-4">
                            {recentActivity.map((activity, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: 8 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.08, duration: 0.4 }}
                                    className="flex items-start gap-4 p-4 rounded-xl bg-surface/50 border border-border/50"
                                >
                                    <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-base text-text-primary">
                                            {activity.action}{" "}
                                            <span className="text-primary font-medium">
                                                {activity.target}
                                            </span>
                                        </p>
                                        <p className="text-sm text-text-muted mt-1">{activity.time}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
