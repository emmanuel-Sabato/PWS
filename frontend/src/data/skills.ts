// Skills data organized by category

export interface Skill {
    name: string;
    level: "Expert" | "Advanced" | "Proficient";
    experience: string;
    projectRef?: string;
}

export interface SkillCategory {
    id: string;
    title: string;
    icon: string;
    description: string;
    skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
    {
        id: "frontend",
        title: "Frontend",
        icon: "🎨",
        description: "Building responsive, accessible, and performant user interfaces",
        skills: [
            { name: "React", level: "Expert", experience: "3+ years", projectRef: "PWE, F-D-CENTER" },
            { name: "Next.js", level: "Expert", experience: "2+ years", projectRef: "PWE, Kipharma" },
            { name: "TypeScript", level: "Advanced", experience: "2+ years", projectRef: "PWE" },
            { name: "TailwindCSS", level: "Expert", experience: "2+ years", projectRef: "All Projects" },
            { name: "Framer Motion", level: "Advanced", experience: "1+ year", projectRef: "PWE" },
            { name: "React Native", level: "Advanced", experience: "1+ year", projectRef: "CBHP App" },
        ],
    },
    {
        id: "backend",
        title: "Backend",
        icon: "⚙️",
        description: "Designing scalable APIs and server-side architectures",
        skills: [
            { name: "Node.js", level: "Expert", experience: "3+ years", projectRef: "F-D-CENTER, Kipharma" },
            { name: "Express.js", level: "Expert", experience: "3+ years", projectRef: "All Backend Projects" },
            { name: "NestJS", level: "Proficient", experience: "1+ year", projectRef: "Enterprise Systems" },
            { name: "Python", level: "Advanced", experience: "2+ years", projectRef: "Automation Scripts" },
            { name: "REST APIs", level: "Expert", experience: "3+ years", projectRef: "All Projects" },
            { name: "GraphQL", level: "Proficient", experience: "1+ year", projectRef: "Dashboard Systems" },
        ],
    },
    {
        id: "cloud",
        title: "Cloud & DevOps",
        icon: "☁️",
        description: "Deploying and managing cloud infrastructure",
        skills: [
            { name: "Vercel", level: "Expert", experience: "2+ years", projectRef: "All Frontend Deployments" },
            { name: "AWS", level: "Proficient", experience: "1+ year", projectRef: "Production Systems" },
            { name: "Docker", level: "Advanced", experience: "2+ years", projectRef: "Containerized Apps" },
            { name: "GitHub Actions", level: "Advanced", experience: "2+ years", projectRef: "CI/CD Pipelines" },
            { name: "Nginx", level: "Proficient", experience: "1+ year", projectRef: "Server Configurations" },
            { name: "Linux", level: "Advanced", experience: "3+ years", projectRef: "Server Management" },
        ],
    },
    {
        id: "databases",
        title: "Databases",
        icon: "🗄️",
        description: "Data modeling and database management",
        skills: [
            { name: "MongoDB", level: "Expert", experience: "3+ years", projectRef: "F-D-CENTER, Kipharma" },
            { name: "PostgreSQL", level: "Advanced", experience: "2+ years", projectRef: "Enterprise Systems" },
            { name: "Redis", level: "Proficient", experience: "1+ year", projectRef: "Caching Systems" },
            { name: "SQLite", level: "Advanced", experience: "2+ years", projectRef: "CBHP Mobile App" },
            { name: "Prisma", level: "Advanced", experience: "1+ year", projectRef: "Modern Backends" },
            { name: "Mongoose", level: "Expert", experience: "3+ years", projectRef: "All MongoDB Projects" },
        ],
    },
    {
        id: "design",
        title: "Design & Media",
        icon: "🎯",
        description: "Creating beautiful and functional designs",
        skills: [
            { name: "Figma", level: "Advanced", experience: "2+ years", projectRef: "UI/UX Designs" },
            { name: "Adobe XD", level: "Proficient", experience: "1+ year", projectRef: "Prototypes" },
            { name: "Cloudinary", level: "Advanced", experience: "2+ years", projectRef: "Media Management" },
            { name: "UI/UX Design", level: "Advanced", experience: "2+ years", projectRef: "All Projects" },
            { name: "Responsive Design", level: "Expert", experience: "3+ years", projectRef: "All Web Projects" },
            { name: "Accessibility", level: "Advanced", experience: "2+ years", projectRef: "Public Platforms" },
        ],
    },
];
