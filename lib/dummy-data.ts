// lib/dummy-data.ts

export type MockProject = {
  title: string;
  desc: string;
  tech: string[];
  link: string;
  github?: string;
};

export type MockExperience = {
  company: string;
  role: string;
  duration: string;
  location?: string;
  description?: string;
};

export type MockEducation = {
  school: string;
  degree: string;
  duration: string;
  location?: string;
};

export type MockSocials = {
  github: string;
  linkedin: string;
  twitter: string;
  resume: string;
  leetcode?: string;
};

export type MockPortfolio = {
  name: string;
  role: string;
  location: string;
  bio: string;
  email: string;
  socials: MockSocials;
  experience: MockExperience[];
  education: MockEducation[];
  skills: string[];
  projects: MockProject[];
};

const cloneMockPortfolio = (portfolio: MockPortfolio): MockPortfolio => ({
  ...portfolio,
  socials: { ...portfolio.socials },
  experience: portfolio.experience.map((job) => ({ ...job })),
  education: portfolio.education.map((edu) => ({ ...edu })),
  skills: [...portfolio.skills],
  projects: portfolio.projects.map((project) => ({
    ...project,
    tech: [...project.tech],
  })),
});

export const mockUsers: MockPortfolio[] = [
  {
    name: "Adam Smith",
    role: "Full Stack Developer",
    location: "San Francisco, CA",

    bio: "I build pixel-perfect, engaging, and accessible digital experiences.",
    email: "adam.smith@example.com",
    socials: {
      github: "https://github.com/adamsmith",
      linkedin: "https://linkedin.com/in/adamsmith",
      twitter: "https://twitter.com/adamsmith",
      resume: "https://example.com/resume/adam-smith.pdf",
      leetcode: "https://leetcode.com/adamsmith/",
    },
    experience: [
      {
        company: "Pixel Forge Labs",
        role: "Senior Full Stack Developer",
        duration: "2023 - Present",
        location: "San Francisco, CA",
        description: "Leading delivery of client platforms with Next.js, Node.js, and cloud-native APIs.",
      },
      {
        company: "BrightCart",
        role: "Frontend Developer",
        duration: "2021 - 2023",
        location: "Remote, US",
        description: "Built conversion-focused storefront experiences and reusable UI components.",
      },
    ],
    education: [
      {
        school: "University of California, Irvine",
        degree: "B.S. in Computer Science",
        duration: "2017 - 2021",
        location: "Irvine, CA",
      },
    ],
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
    projects: [
      {
        title: "Folyo SaaS",
        desc: "A platform to build portfolios in seconds using Next.js and AI.",
        tech: ["Next.js", "Stripe", "Tailwind"],
        link: "https://example.com/folyo-saas",
      },
      {
        title: "E-Commerce Dashboard",
        desc: "A complete admin panel for managing products and orders.",
        tech: ["React", "Redux", "Chart.js"],
        link: "https://example.com/ecommerce-dashboard",
      },
      {
        title: "AI Chatbot",
        desc: "An intelligent support bot powered by OpenAI models.",
        tech: ["Python", "FastAPI", "OpenAI"],
        link: "https://example.com/ai-chatbot",
      },
    ],
  },
  {
    name: "Priya Nair",
    role: "Senior Frontend Engineer",
    location: "Bengaluru, India",
    bio: "I craft fast, accessible interfaces with strong product thinking.",
    email: "priya.nair@example.com",
    socials: {
      github: "https://github.com/priyanair",
      linkedin: "https://linkedin.com/in/priyanair",
      twitter: "https://twitter.com/priyanairdev",
      resume: "https://example.com/resume/priya-nair.pdf",
      leetcode: "https://leetcode.com/priyanair/",
    },
    experience: [
      {
        company: "Nimbus Studio",
        role: "Senior Frontend Engineer",
        duration: "2022 - Present",
        location: "Bengaluru, India",
        description: "Owns design-system architecture and performance standards across product surfaces.",
      },
      {
        company: "BlueOrbit",
        role: "UI Engineer",
        duration: "2019 - 2022",
        location: "Chennai, India",
        description: "Delivered mobile-first marketing sites and internal tooling dashboards.",
      },
    ],
    education: [
      {
        school: "NIT Trichy",
        degree: "B.Tech in Information Technology",
        duration: "2015 - 2019",
        location: "Tiruchirappalli, India",
      },
    ],
    skills: ["React", "Next.js", "TypeScript", "Framer Motion", "Tailwind CSS", "Figma"],
    projects: [
      {
        title: "Design System Hub",
        desc: "A reusable component library with tokens, docs, and visual tests.",
        tech: ["Next.js", "Storybook", "TypeScript"],
        link: "https://example.com/design-system-hub",
      },
      {
        title: "Realtime Whiteboard",
        desc: "Collaborative drawing and note-taking app with live cursors.",
        tech: ["React", "Socket.IO", "Canvas API"],
        link: "https://example.com/realtime-whiteboard",
      },
      {
        title: "SaaS Onboarding Flow",
        desc: "Data-driven onboarding journey that improved activation rates.",
        tech: ["Next.js", "A/B Testing", "PostHog"],
        link: "https://example.com/saas-onboarding-flow",
      },
    ],
  },
  {
    name: "Mason Lee",
    role: "Backend Engineer",
    location: "Seattle, WA",
    bio: "I design reliable APIs and data systems that scale under load.",
    email: "mason.lee@example.com",
    socials: {
      github: "https://github.com/masonlee",
      linkedin: "https://linkedin.com/in/masonlee",
      twitter: "https://twitter.com/masonleecodes",
      resume: "https://example.com/resume/mason-lee.pdf",
      leetcode: "https://leetcode.com/masonlee/",
    },
    experience: [
      {
        company: "ScaleStack",
        role: "Backend Engineer",
        duration: "2021 - Present",
        location: "Seattle, WA",
        description: "Designs high-throughput APIs and asynchronous processing pipelines.",
      },
      {
        company: "CloudRail",
        role: "Software Engineer",
        duration: "2018 - 2021",
        location: "Portland, OR",
        description: "Implemented billing, authentication, and observability services.",
      },
    ],
    education: [
      {
        school: "University of Washington",
        degree: "B.S. in Software Engineering",
        duration: "2014 - 2018",
        location: "Seattle, WA",
      },
    ],
    skills: ["Node.js", "PostgreSQL", "Redis", "Kafka", "Docker", "AWS"],
    projects: [
      {
        title: "Order Processing Engine",
        desc: "Fault-tolerant event-driven service for order and payment workflows.",
        tech: ["Node.js", "Kafka", "PostgreSQL"],
        link: "https://example.com/order-processing-engine",
      },
      {
        title: "Rate Limit Gateway",
        desc: "API gateway middleware with tenant-aware throttling and analytics.",
        tech: ["Express", "Redis", "Prometheus"],
        link: "https://example.com/rate-limit-gateway",
      },
      {
        title: "Audit Trail Service",
        desc: "Immutable audit log pipeline for compliance-heavy applications.",
        tech: ["Go", "MongoDB", "S3"],
        link: "https://example.com/audit-trail-service",
      },
    ],
  },
  {
    name: "Sofia Martinez",
    role: "Mobile App Developer",
    location: "Miami, FL",
    bio: "I build delightful cross-platform mobile apps with native-like feel.",
    email: "sofia.martinez@example.com",
    socials: {
      github: "https://github.com/sofiamartinez",
      linkedin: "https://linkedin.com/in/sofiamartinez",
      twitter: "https://twitter.com/sofiaonmobile",
      resume: "https://example.com/resume/sofia-martinez.pdf",
      leetcode: "https://leetcode.com/sofiamartinez/",
    },
    experience: [
      {
        company: "PocketLabs",
        role: "Mobile App Developer",
        duration: "2022 - Present",
        location: "Miami, FL",
        description: "Ships cross-platform React Native features with offline-first architecture.",
      },
      {
        company: "Transitly",
        role: "Junior Mobile Engineer",
        duration: "2020 - 2022",
        location: "Austin, TX",
        description: "Built rider-facing booking and notification flows used by thousands daily.",
      },
    ],
    education: [
      {
        school: "Florida International University",
        degree: "B.S. in Computer Engineering",
        duration: "2016 - 2020",
        location: "Miami, FL",
      },
    ],
    skills: ["React Native", "Expo", "TypeScript", "Firebase", "GraphQL", "Jest"],
    projects: [
      {
        title: "Habit Tracker Pro",
        desc: "A streak-based habit app with offline mode and smart reminders.",
        tech: ["React Native", "Expo", "SQLite"],
        link: "https://example.com/habit-tracker-pro",
      },
      {
        title: "Travel Buddy",
        desc: "Trip planner with shared itineraries and map-based collaboration.",
        tech: ["React Native", "Firebase", "Mapbox"],
        link: "https://example.com/travel-buddy",
      },
      {
        title: "Health Metrics Companion",
        desc: "Daily wellness dashboard integrating wearable data and trends.",
        tech: ["React Native", "GraphQL", "Reanimated"],
        link: "https://example.com/health-metrics-companion",
      },
    ],
  },
  {
    name: "Ethan Brown",
    role: "DevOps Engineer",
    location: "Phoenix, AZ",
    bio: "I automate infrastructure and CI/CD pipelines for fast, safe releases.",
    email: "ethan.brown@example.com",
    socials: {
      github: "https://github.com/ethanbrown",
      linkedin: "https://linkedin.com/in/ethanbrown",
      twitter: "https://twitter.com/ethanops",
      resume: "https://example.com/resume/ethan-brown.pdf",
      leetcode: "https://leetcode.com/ethanbrown/",
    },
    experience: [
      {
        company: "InfraGrid",
        role: "DevOps Engineer",
        duration: "2021 - Present",
        location: "Phoenix, AZ",
        description: "Automates deployments and incident response workflows for multi-region services.",
      },
      {
        company: "ByteCloud",
        role: "Systems Engineer",
        duration: "2017 - 2021",
        location: "Salt Lake City, UT",
        description: "Managed Linux fleets and modernized CI/CD with infrastructure as code.",
      },
    ],
    education: [
      {
        school: "Arizona State University",
        degree: "B.S. in Computer Systems Engineering",
        duration: "2013 - 2017",
        location: "Tempe, AZ",
      },
    ],
    skills: ["Terraform", "Kubernetes", "GitHub Actions", "AWS", "Linux", "Grafana"],
    projects: [
      {
        title: "Multi-Env Terraform Stack",
        desc: "Reusable IaC modules for staging and production environments.",
        tech: ["Terraform", "AWS", "Terragrunt"],
        link: "https://example.com/multi-env-terraform-stack",
      },
      {
        title: "K8s Deployment Platform",
        desc: "Internal platform for one-click service deployments with rollbacks.",
        tech: ["Kubernetes", "Helm", "Argo CD"],
        link: "https://example.com/k8s-deployment-platform",
      },
      {
        title: "Incident Command Center",
        desc: "Unified monitoring and alert correlation dashboard for on-call teams.",
        tech: ["Prometheus", "Grafana", "Loki"],
        link: "https://example.com/incident-command-center",
      },
    ],
  },
  {
    name: "Aisha Khan",
    role: "ML Engineer",
    location: "Pittsburgh, PA",
    bio: "I ship practical machine learning features from prototype to production.",
    email: "aisha.khan@example.com",
    socials: {
      github: "https://github.com/aishakhan",
      linkedin: "https://linkedin.com/in/aishakhan",
      twitter: "https://twitter.com/aishaml",
      resume: "https://example.com/resume/aisha-khan.pdf",
      leetcode: "https://leetcode.com/aishakhan/",
    },
    experience: [
      {
        company: "SignalMind AI",
        role: "ML Engineer",
        duration: "2023 - Present",
        location: "New York, NY",
        description: "Deploys NLP and vision models with robust monitoring and rollout controls.",
      },
      {
        company: "DataBloom",
        role: "Data Scientist",
        duration: "2020 - 2023",
        location: "Boston, MA",
        description: "Built demand forecasting and churn prediction models for B2B clients.",
      },
    ],
    education: [
      {
        school: "Carnegie Mellon University",
        degree: "M.S. in Machine Learning",
        duration: "2018 - 2020",
        location: "Pittsburgh, PA",
      },
      {
        school: "University of Illinois Urbana-Champaign",
        degree: "B.S. in Computer Science",
        duration: "2014 - 2018",
        location: "Urbana, IL",
      },
    ],
    skills: ["Python", "PyTorch", "FastAPI", "MLOps", "Docker", "Pandas"],
    projects: [
      {
        title: "Resume Matcher",
        desc: "NLP service that ranks candidate-job fit with explainable scores.",
        tech: ["Python", "FastAPI", "Transformers"],
        link: "https://example.com/resume-matcher",
      },
      {
        title: "Demand Forecast API",
        desc: "Forecasting engine used by supply teams for inventory planning.",
        tech: ["PyTorch", "Time Series", "PostgreSQL"],
        link: "https://example.com/demand-forecast-api",
      },
      {
        title: "Vision QA Assistant",
        desc: "Image understanding API that answers domain-specific questions.",
        tech: ["Python", "ONNX", "Docker"],
        link: "https://example.com/vision-qa-assistant",
      },
    ],
  },
  {
    name: "Olivia Chen",
    role: "UX/UI Designer",
    location: "London, UK",
    bio: "I design intuitive and beautiful user experiences that solve real problems.",
    email: "olivia.chen@example.com",
    socials: {
      github: "https://github.com/oliviachen",
      linkedin: "https://linkedin.com/in/oliviachen",
      twitter: "https://twitter.com/oliviadesigns",
      resume: "https://example.com/resume/olivia-chen.pdf",
      leetcode: "https://leetcode.com/oliviachen/",
    },
    experience: [
      {
        company: "FlowState",
        role: "Lead Product Designer",
        duration: "2022 - Present",
        location: "London, UK",
        description: "Leading the design of a new suite of productivity tools, focusing on user research and interaction design.",
      },
      {
        company: "Creative Assembly",
        role: "UI/UX Designer",
        duration: "2019 - 2022",
        location: "Horsham, UK",
        description: "Designed and prototyped user interfaces for AAA games, ensuring a seamless player experience.",
      },
    ],
    education: [
      {
        school: "Royal College of Art",
        degree: "M.A. in Digital Direction",
        duration: "2017 - 2019",
        location: "London, UK",
      },
    ],
    skills: ["Figma", "Sketch", "Adobe XD", "User Research", "Prototyping", "Design Systems"],
    projects: [
      {
        title: "Productivity App Redesign",
        desc: "A complete redesign of a popular productivity app, resulting in a 20% increase in user engagement.",
        tech: ["Figma", "User Research", "A/B Testing"],
        link: "https://example.com/productivity-app-redesign",
      },
      {
        title: "Game UI System",
        desc: "A modular and reusable UI system for a AAA game, improving consistency and reducing development time.",
        tech: ["Figma", "Design System", "Prototyping"],
        link: "https://example.com/game-ui-system",
      },
      {
        title: "E-commerce Website",
        desc: "A user-friendly e-commerce website with a focus on conversion rate optimization.",
        tech: ["Sketch", "Magento", "CRO"],
        link: "https://example.com/ecommerce-website",
      },
    ],
  },
];

// Backward-compatible single mock user for existing imports.
export const mockUser: MockPortfolio = cloneMockPortfolio(mockUsers[0]);

export const getMockUserByIndex = (index: number): MockPortfolio => {
  const normalizedIndex =
    ((Math.trunc(index) % mockUsers.length) + mockUsers.length) % mockUsers.length;
  return cloneMockPortfolio(mockUsers[normalizedIndex]);
};

export const getMockUserBySeed = (seed: string): MockPortfolio => {
  if (!seed) return cloneMockPortfolio(mockUsers[0]);

  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash << 5) - hash + seed.charCodeAt(index);
    hash |= 0;
  }

  return getMockUserByIndex(Math.abs(hash));
};
