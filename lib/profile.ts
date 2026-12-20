import type { PortfolioData } from "@/types/portfolio";

export type PersonalNotes = {
  phone: string;
  website: string;
  languages: string;
  certifications: string;
  awards: string;
  additional: string;
};

export type Profile = PortfolioData & { notes: PersonalNotes };
export type DashboardAccount = {
  name: string;
  email: string;
  username: string;
  plan: string;
  activatedAt?: string;
  expiresAt?: string;
};

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const list = (values: string[] = []) => values.map(text).filter(Boolean);

export function personalNotes(notes?: Partial<PersonalNotes>): PersonalNotes {
  return {
    phone: text(notes?.phone),
    website: text(notes?.website),
    languages: text(notes?.languages),
    certifications: text(notes?.certifications),
    awards: text(notes?.awards),
    additional: text(notes?.additional),
  };
}

// Explicit allowlist for fields shared by the public site and the two editors.
export function portfolioFields(data: Partial<PortfolioData>): PortfolioData {
  const resume = text(data.socials?.resume ?? data.resumeUrl);
  return {
    name: text(data.name),
    email: text(data.email),
    role: text(data.role),
    location: text(data.location),
    bio: text(data.bio),
    resumeUrl: resume,
    socials: {
      github: text(data.socials?.github),
      linkedin: text(data.socials?.linkedin),
      twitter: text(data.socials?.twitter),
      leetcode: text(data.socials?.leetcode),
      resume,
    },
    skills: list(data.skills),
    education: (data.education ?? [])
      .map((item) => ({
        school: text(item.school || item.institution),
        degree: text(item.degree),
        duration: text(item.duration || item.year),
        location: text(item.location),
        grade: text(item.grade),
        description: text(item.description),
      }))
      .filter((item) => Object.values(item).some(Boolean)),
    experience: (data.experience ?? [])
      .map((item) => ({
        company: text(item.company),
        role: text(item.role),
        duration: text(item.duration),
        location: text(item.location),
        description: text(item.description || item.desc),
      }))
      .filter((item) => Object.values(item).some(Boolean)),
    projects: (data.projects ?? [])
      .map((item) => ({
        title: text(item.title),
        desc: text(item.desc || item.description),
        tech: list(item.tech),
        link: text(item.link),
        github: text(item.github),
      }))
      .filter((item) => item.title || item.desc || item.link || item.github || item.tech.length),
  };
}

export function validLinks(data: PortfolioData) {
  const links = [...Object.values(data.socials), ...data.projects.flatMap((p) => [p.link, p.github])];
  return links.every((link) => {
    if (!link) return true;
    try {
      const url = new URL(link);
      return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password;
    } catch {
      return false;
    }
  });
}
