import type { Profile } from "@/lib/profile";

const labels = {
  name: "Full name",
  role: "Professional title",
  location: "Location",
  email: "Public email",
  bio: "About you",
  github: "GitHub",
  linkedin: "LinkedIn",
  twitter: "X / Twitter",
  leetcode: "LeetCode",
  skills: "Skills",
  experience: "Experience",
  education: "Education",
  projects: "Projects",
  phone: "Phone",
  website: "Website",
  languages: "Languages",
  awards: "Awards",
  certifications: "Certifications",
  additional: "Other details",
};

export type Field = keyof typeof labels;
const fields = Object.keys(labels) as Field[];

function values(p: Profile) {
  return { ...p, ...p.socials, ...p.notes };
}

export function reviewFields(before: Profile, after: Profile) {
  const old = values(before),
    incoming = values(after);
  return fields
    .filter((key) => incoming[key]?.length)
    .map((key) => ({
      key,
      label: labels[key],
      privateField: key in after.notes,
      value: incoming[key],
      previous: old[key],
    }));
}

function combine<T>(before: T[], after: T[], identify: (item: T) => string) {
  const key = (item: T) => identify(item).trim().toLowerCase().replace(/\s+/g, " ");
  const known = new Set(before.map(key));
  return [...before, ...after.filter((item) => !known.has(key(item)))];
}

export function applyImport(
  before: Profile,
  incoming: Profile,
  selected: Field[],
  keepLists: boolean,
): Profile {
  const next = { ...before, socials: { ...before.socials }, notes: { ...before.notes } };
  const data = values(incoming);
  for (const key of selected) {
    const value = data[key];
    if (!value?.length) continue;
    if (keepLists && key === "skills") next.skills = combine(before.skills, incoming.skills, (s) => s);
    else if (keepLists && key === "projects")
      next.projects = combine(before.projects, incoming.projects, (p) => p.title || p.link || p.desc);
    else if (keepLists && key === "experience")
      next.experience = combine(before.experience, incoming.experience, (e) =>
        [e.company, e.role, e.duration].join(" "),
      );
    else if (keepLists && key === "education")
      next.education = combine(before.education, incoming.education, (e) =>
        [e.school, e.degree, e.duration].join(" "),
      );
    else {
      const target = key in incoming.notes ? next.notes : key in incoming.socials ? next.socials : next;
      Object.assign(target, { [key]: value });
    }
  }
  return next;
}
