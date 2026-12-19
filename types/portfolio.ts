export type Project = {
  id?: string;
  title: string;
  desc: string;
  description?: string;
  tech: string[];
  link: string;
  github?: string;
};

export type Experience = {
  id?: string;
  desc?: string;
  company: string;
  role: string;
  duration: string;
  location?: string;
  description?: string;
};

export type Education = {
  id?: string;
  institution?: string;
  year?: string;
  grade?: string;
  description?: string;
  school: string;
  degree: string;
  duration: string;
  location?: string;
};

export type PortfolioData = {
  name: string;
  role: string;
  location: string;
  bio: string;
  email: string;
  theme?: string;
  username?: string;
  resumeUrl?: string;
  socials: {
    github: string;
    linkedin: string;
    twitter: string;
    resume: string;
    leetcode?: string;
  };
  experience: Experience[];
  education: Education[];
  skills: string[];
  projects: Project[];
};
