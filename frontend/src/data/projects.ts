// Projects data for case studies

export interface Project {
    id: string;
    slug: string;
    title: string;
    shortDescription: string;
    fullDescription: string;
    image: string;
    category: "web" | "mobile" | "system" | "saas";
    techStack: string[];
    features: string[];
    problemStatement?: string;
    solution?: string;
    lessonsLearned?: string[];
    liveUrl?: string;
    githubUrl?: string;
    screenshots?: string[];
    isFeatured: boolean;
    completedAt: string;
}

export const projects: Project[] = [
    {
        id: "1",
        slug: "pwe-portfolio",
        title: "Personal Website Ecosystem",
        shortDescription: "A world-class portfolio ecosystem showcasing engineering depth and system thinking",
        fullDescription: "A comprehensive portfolio platform built with Next.js, featuring 3D animations, live dashboard integration, and a complete blog system. Designed to demonstrate engineering maturity and scalable architecture.",
        image: "/projects/pwe-hero.png",
        category: "web",
        techStack: ["Next.js", "TypeScript", "TailwindCSS", "Framer Motion", "Three.js", "MDX"],
        features: [
            "3D animated hero section",
            "Live GitHub dashboard",
            "Interactive skills visualization",
            "System architecture diagrams",
            "Dark/Light mode",
            "Multi-language support",
        ],
        problemStatement: "Traditional portfolios fail to demonstrate real engineering capabilities and system thinking.",
        solution: "Built a product-level portfolio that functions as a developer platform, showcasing architecture decisions and live metrics.",
        lessonsLearned: [
            "Importance of performance optimization with 3D graphics",
            "Balancing aesthetics with accessibility",
            "Creating maintainable component architecture",
        ],
        liveUrl: "https://emmanuelsabato.dev",
        githubUrl: "https://github.com/emmanuel-Sabato/PWE",
        isFeatured: true,
        completedAt: "2024-12",
    },
    {
        id: "2",
        slug: "f-d-center",
        title: "F-D CENTER",
        shortDescription: "Food distribution and management platform for businesses",
        fullDescription: "A comprehensive food distribution center management system with inventory tracking, order management, and real-time analytics.",
        image: "/projects/fd-center.png",
        category: "saas",
        techStack: ["React", "Node.js", "MongoDB", "Express", "Cloudinary", "JWT"],
        features: [
            "Multi-branch management",
            "Real-time inventory tracking",
            "Order processing system",
            "Role-based access control",
            "Analytics dashboard",
            "Image management with Cloudinary",
        ],
        problemStatement: "Food distribution centers lack integrated systems for managing inventory across multiple branches.",
        solution: "Created a unified platform connecting all branches with real-time sync and comprehensive reporting.",
        liveUrl: "https://fd-center.vercel.app",
        githubUrl: "https://github.com/emmanuel-Sabato/F-D-CENTER",
        isFeatured: true,
        completedAt: "2024-12",
    },
    {
        id: "3",
        slug: "kipharma-website",
        title: "Kipharma Website",
        shortDescription: "Modern pharmaceutical company website with product catalog",
        fullDescription: "A professional pharmaceutical company website featuring product catalogs, company information, and contact systems.",
        image: "/projects/kipharma.png",
        category: "web",
        techStack: ["Next.js", "TailwindCSS", "Framer Motion", "Cloudinary"],
        features: [
            "Product catalog",
            "Branch locator",
            "Contact forms",
            "SEO optimized",
            "Responsive design",
        ],
        liveUrl: "https://kipharma.vercel.app",
        githubUrl: "https://github.com/emmanuel-Sabato/Kipharma-Website",
        isFeatured: true,
        completedAt: "2024-12",
    },
    {
        id: "4",
        slug: "cbhp-mobile-app",
        title: "CBHP Mobile App",
        shortDescription: "Offline-first mobile app for Community Based Health Promoters",
        fullDescription: "A government-level mobile application for Community Health Promoters, featuring offline-first architecture, household management, and visit tracking.",
        image: "/projects/cbhp-app.png",
        category: "mobile",
        techStack: ["React Native", "Expo", "SQLite", "TypeScript", "Redux"],
        features: [
            "Offline-first architecture",
            "Automatic sync when online",
            "Household registration",
            "Visit tracking",
            "Reports generation",
            "Multi-language support",
        ],
        problemStatement: "Field health workers in rural areas lack reliable tools that work without internet connectivity.",
        solution: "Built an offline-first mobile app with SQLite that syncs automatically when connectivity is restored.",
        lessonsLearned: [
            "Designing for unreliable network conditions",
            "SQLite schema optimization",
            "State management for offline scenarios",
        ],
        githubUrl: "https://github.com/emmanuel-Sabato/CBHP-App",
        isFeatured: true,
        completedAt: "2024-12",
    },
    {
        id: "5",
        slug: "save-me-platform",
        title: "SAVE ME Platform",
        shortDescription: "Social impact platform for survivors of violence",
        fullDescription: "A social platform connecting survivors with support resources, featuring anonymous story sharing and verified approver system.",
        image: "/projects/save-me.png",
        category: "web",
        techStack: ["React", "Node.js", "MongoDB", "Cloudinary", "JWT"],
        features: [
            "Anonymous story sharing",
            "Approver workflow",
            "Resource directory",
            "Admin dashboard",
            "Content moderation",
        ],
        isFeatured: false,
        completedAt: "2024-12",
    },
    {
        id: "6",
        slug: "apartment-management",
        title: "Apartment Management System",
        shortDescription: "Complete apartment management with billing and tenant portal",
        fullDescription: "An apartment management system featuring tenant management, billing, payment tracking, and admin dashboards.",
        image: "/projects/apartment.png",
        category: "saas",
        techStack: ["React", "Svelte", "Node.js", "MongoDB", "Cloudinary"],
        features: [
            "Tenant portal",
            "Bill management",
            "Payment receipts",
            "Admin dashboard",
            "Room management",
        ],
        isFeatured: false,
        completedAt: "2024-12",
    },
];

export const featuredProjects = projects.filter((p) => p.isFeatured);
