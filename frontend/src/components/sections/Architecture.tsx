"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import { Download, ZoomIn, Workflow, Shield, Rocket } from "lucide-react";

const diagrams = [
    {
        id: "system",
        title: "System Architecture",
        description: "How components interact in my full-stack applications",
        icon: Workflow,
        diagram: `
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐              │
│  │   Next.js   │  │ React Native│  │   Admin UI  │              │
│  │   Web App   │  │  Mobile App │  │  Dashboard  │              │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘              │
└─────────┼────────────────┼────────────────┼──────────────────────┘
          │                │                │
          └────────────────┼────────────────┘
                           │
          ┌────────────────▼────────────────┐
          │           API GATEWAY           │
          │    (Rate Limiting, Auth, etc)   │
          └────────────────┬────────────────┘
                           │
┌──────────────────────────┼──────────────────────────────────────┐
│                    BACKEND SERVICES                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐        │
│  │   Auth   │  │   User   │  │ Business │  │  Upload  │        │
│  │ Service  │  │ Service  │  │  Logic   │  │ Service  │        │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘        │
└───────┼─────────────┼─────────────┼─────────────┼────────────────┘
        │             │             │             │
┌───────┼─────────────┼─────────────┼─────────────┼────────────────┐
│       ▼             ▼             ▼             ▼       DATA     │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌───────────┐  LAYER   │
│  │ MongoDB │  │  Redis  │  │  PostgreSQL │  │ Cloudinary│         │
│  │ (Main)  │  │ (Cache) │  │ (Analytics) │  │  (Media)  │         │
│  └─────────┘  └─────────┘  └─────────┘  └───────────┘           │
└──────────────────────────────────────────────────────────────────┘
    `,
    },
    {
        id: "auth",
        title: "Authentication Flow",
        description: "JWT-based authentication with refresh token rotation",
        icon: Shield,
        diagram: `
┌──────────────────────────────────────────────────────────────┐
│                    JWT AUTHENTICATION FLOW                    │
└──────────────────────────────────────────────────────────────┘

    ┌────────┐                                    ┌────────────┐
    │ Client │                                    │   Server   │
    └───┬────┘                                    └─────┬──────┘
        │                                               │
        │  1. POST /auth/login                          │
        │  { email, password }                          │
        ├──────────────────────────────────────────────►│
        │                                               │
        │                            2. Validate Creds  │
        │                            3. Generate Tokens │
        │                                               │
        │  4. { accessToken, refreshToken }             │
        │◄──────────────────────────────────────────────┤
        │                                               │
        │  5. Store refreshToken in httpOnly cookie     │
        │  6. Store accessToken in memory               │
        │                                               │
        │  7. API Request                               │
        │  Authorization: Bearer <accessToken>          │
        ├──────────────────────────────────────────────►│
        │                                               │
        │                            8. Verify JWT      │
        │                            9. Process Request │
        │                                               │
        │  10. Response Data                            │
        │◄──────────────────────────────────────────────┤
        │                                               │
    ────┴───── Access Token Expired ────────────────────┴────
        │                                               │
        │  11. POST /auth/refresh                       │
        │  Cookie: refreshToken                         │
        ├──────────────────────────────────────────────►│
        │                                               │
        │                           12. Verify Refresh  │
        │                           13. Rotate Tokens   │
        │                                               │
        │  14. { newAccessToken, newRefreshToken }      │
        │◄──────────────────────────────────────────────┤
    `,
    },
    {
        id: "cicd",
        title: "CI/CD Pipeline",
        description: "Automated deployment workflow from commit to production",
        icon: Rocket,
        diagram: `
┌──────────────────────────────────────────────────────────────┐
│                     CI/CD PIPELINE                            │
└──────────────────────────────────────────────────────────────┘

  ┌─────────────┐     ┌─────────────────────────────────────────┐
  │   GitHub    │     │            GitHub Actions               │
  │    Push     │────►│                                         │
  └─────────────┘     │  ┌─────────────────────────────────┐   │
                      │  │         Workflow Trigger         │   │
                      │  └──────────────┬──────────────────┘   │
                      │                 │                       │
                      │  ┌──────────────▼──────────────────┐   │
                      │  │      Install Dependencies        │   │
                      │  │        npm ci / yarn             │   │
                      │  └──────────────┬──────────────────┘   │
                      │                 │                       │
                      │  ┌──────────────▼──────────────────┐   │
                      │  │         Run Linter               │   │
                      │  │       npm run lint               │   │
                      │  └──────────────┬──────────────────┘   │
                      │                 │                       │
                      │  ┌──────────────▼──────────────────┐   │
                      │  │         Run Tests                │   │
                      │  │       npm run test               │   │
                      │  └──────────────┬──────────────────┘   │
                      │                 │                       │
                      │  ┌──────────────▼──────────────────┐   │
                      │  │         Build Project            │   │
                      │  │       npm run build              │   │
                      │  └──────────────┬──────────────────┘   │
                      └─────────────────┼───────────────────────┘
                                        │
         ┌──────────────────────────────┴──────────────────┐
         │                                                  │
         ▼                                                  ▼
  ┌─────────────┐                                  ┌─────────────┐
  │   Vercel    │                                  │   Railway   │
  │  Frontend   │                                  │   Backend   │
  │ Deployment  │                                  │ Deployment  │
  └─────────────┘                                  └─────────────┘
         │                                                  │
         └──────────────────────────────────────────────────┘
                                │
                     ┌──────────▼──────────┐
                     │   🚀 Production     │
                     │      Ready!         │
                     └─────────────────────┘
    `,
    },
];

export default function Architecture() {
    return (
        <section id="architecture" className="section bg-background relative">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
            </div>

            <div className="container-custom relative z-10">
                <SectionHeader
                    title="How I Design & Build Systems"
                    subtitle="Architecture patterns and workflows I use in production"
                />

                {/* Diagram Cards */}
                <div className="space-y-8">
                    {diagrams.map((diagram, index) => (
                        <motion.div
                            key={diagram.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="group"
                        >
                            <div className="p-6 md:p-8 rounded-2xl bg-surface/50 border border-border hover:border-primary/30 transition-all duration-500">
                                {/* Header */}
                                <div className="flex items-start justify-between mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 rounded-xl bg-primary/10 text-primary">
                                            <diagram.icon size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-text-primary">
                                                {diagram.title}
                                            </h3>
                                            <p className="text-text-muted text-sm">
                                                {diagram.description}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="ghost" size="sm" leftIcon={<ZoomIn size={16} />}>
                                            Zoom
                                        </Button>
                                        <Button variant="ghost" size="sm" leftIcon={<Download size={16} />}>
                                            Download
                                        </Button>
                                    </div>
                                </div>

                                {/* Diagram */}
                                <div className="relative overflow-x-auto">
                                    <pre className="text-xs md:text-sm font-mono text-text-muted bg-background rounded-xl p-6 border border-border overflow-x-auto">
                                        {diagram.diagram}
                                    </pre>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
