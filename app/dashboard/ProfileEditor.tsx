import { useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  ChevronDown,
  CodeXml,
  ContactRound,
  ClipboardPaste,
  FolderOpen,
  GraduationCap,
  Link2,
  LockKeyhole,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import type { Profile } from "@/lib/profile";
import s from "./dashboard.module.css";

const sections = [
  { id: "personal", name: "Personal details", icon: ContactRound },
  { id: "skills", name: "Skills", icon: CodeXml },
  { id: "experience", name: "Experience", icon: BriefcaseBusiness },
  { id: "education", name: "Education", icon: GraduationCap },
  { id: "projects", name: "Projects", icon: FolderOpen },
  { id: "socials", name: "Links", icon: Link2 },
  { id: "notes", name: "Private details", icon: LockKeyhole },
] as const;
type Section = (typeof sections)[number]["id"];

export function profileProgress(p: Profile) {
  const items = [
    p.name.trim(),
    p.email.trim(),
    p.role.trim(),
    p.bio.trim(),
    p.location.trim(),
    p.skills.some((s) => s.trim()),
    p.experience.some((e) => e.role || e.company),
    p.education.some((e) => e.school || e.degree),
    p.projects.some((item) => item.title),
    Object.values(p.socials).some(Boolean),
  ];
  return Math.round((100 * items.filter(Boolean).length) / items.length);
}

type Field = [key: string, label: string, hint?: string, multiline?: boolean];
const fields: Record<Section, Field[]> = {
  personal: [
    ["name", "Full name", "Your name"],
    ["role", "Professional title", "Product designer"],
    ["email", "Public email", "you@example.com"],
    ["location", "Location", "City, country"],
    ["bio", "About you", "A short introduction to your work and interests", true],
  ],
  experience: [
    ["role", "Job title"],
    ["company", "Company"],
    ["duration", "Dates", "Jan 2023 – Present"],
    ["location", "Location"],
    ["description", "Responsibilities and impact", "What did you achieve?", true],
  ],
  education: [
    ["school", "School or university"],
    ["degree", "Degree or course"],
    ["duration", "Dates"],
    ["location", "Location"],
    ["grade", "Grade or GPA"],
    ["description", "Coursework and highlights", "", true],
  ],
  projects: [
    ["title", "Project name"],
    ["tech", "Technologies", "React, TypeScript"],
    ["link", "Live URL", "https://"],
    ["github", "Repository URL", "https://"],
    ["desc", "Project description", "What did you build?", true],
  ],
  socials: [
    ["github", "GitHub"],
    ["linkedin", "LinkedIn"],
    ["twitter", "X / Twitter"],
    ["leetcode", "LeetCode"],
    ["resume", "Public résumé link"],
  ],
  notes: [
    ["phone", "Phone"],
    ["website", "Personal website"],
    ["languages", "Languages", "", true],
    ["certifications", "Certifications", "", true],
    ["awards", "Awards and achievements", "", true],
    ["additional", "Other details", "Publications, volunteering, interests and more", true],
  ],
  skills: [],
};

const singular = { experience: "position", education: "qualification", projects: "project" };
const empty = {
  experience: { company: "", role: "", duration: "" },
  education: { school: "", degree: "", duration: "" },
  projects: { title: "", desc: "", tech: [], link: "", github: "" },
};
type EditorProps = { profile: Profile; update: (p: Profile) => void; paste: () => void };

export default function ProfileEditor({ profile, update, paste }: EditorProps) {
  const [active, setActive] = useState<Section>("personal");
  const index = sections.findIndex((section) => section.id === active);
  const next = sections[index + 1];
  const repeated = active === "experience" || active === "education" || active === "projects" ? active : null;
  const progress = profileProgress(profile);

  function go(section: Section) {
    setActive(section);
    window.scrollTo({ top: Math.max(0, (document.getElementById("profile-editor")?.offsetTop || 0) - 175) });
  }
  function form(obj: object, row?: number) {
    return (
      <div className={s.form}>
        {fields[active].map(([key, label, hint, multiline]) => {
          const val = (obj as Record<string, string | string[]>)[key];
          const props = {
            value: Array.isArray(val) ? val.join(",") : val || "",
            placeholder: hint || (active === "socials" ? "https://" : ""),
            onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
              const value = key === "tech" ? e.target.value.split(",") : e.target.value;
              const changed = { ...obj, [key]: value };
              if (repeated)
                update({
                  ...profile,
                  [repeated]: profile[repeated].map((x, i) => (i === row ? changed : x)),
                });
              else if (active === "personal") update({ ...profile, [key]: value });
              else update({ ...profile, [active]: changed });
            },
          };
          return (
            <label key={key} className={multiline ? s.wide : ""}>
              {label}
              {multiline ? <textarea {...props} rows={active === "notes" ? 3 : 6} /> : <input {...props} />}
            </label>
          );
        })}
      </div>
    );
  }

  return (
    <div className={s.editor} id="profile-editor">
      <aside>
        <div className={s.between}>
          <b>Profile completion</b>
          <strong>{progress}%</strong>
        </div>
        <progress aria-label="Profile completion" max={100} value={progress} />
        <nav aria-label="Profile sections">
          {sections.map(({ id, name, icon: Icon }) => {
            const count = id !== "personal" && Array.isArray(profile[id]) ? profile[id].length : undefined;
            return (
              <button key={id} aria-pressed={active === id} onClick={() => go(id)}>
                <Icon size={17} />
                {name}
                {count !== undefined && <small>{count}</small>}
              </button>
            );
          })}
        </nav>
        <label className={s.mobileSelect}>
          <select aria-label="Profile section" value={active} onChange={(e) => go(e.target.value as Section)}>
            {sections.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
          <ChevronDown size={16} />
        </label>
        <div className={s.importActions}>
          <button onClick={paste}>
            <ClipboardPaste size={15} />
            Paste résumé text
          </button>
        </div>
      </aside>
      <section className={s.card}>
        <div>
          <h2>{sections[index].name}</h2>
          <p>
            {active === "notes"
              ? "Only you can see these details. They stay out of your public portfolio."
              : active === "socials"
                ? "Use full https links. Importing a document doesn’t publish the original file."
                : active === "personal"
                  ? "These details can appear on your portfolio. They don’t change your sign-in information."
                  : active === "skills"
                    ? "Separate skills with commas or new lines."
                    : "Your selected template determines how these entries appear."}
          </p>
        </div>
        {repeated ? (
          <>
            {profile[repeated].map((item, i) => (
              <div key={i} className={s.entry}>
                <div className={s.between}>
                  <b>
                    {("title" in item ? item.title : "school" in item ? item.school : item.role) ||
                      "New " + singular[repeated]}
                  </b>
                  <button
                    aria-label={"Remove " + singular[repeated] + " " + (i + 1)}
                    onClick={() => {
                      update({ ...profile, [repeated]: profile[repeated].filter((_, j) => i !== j) });
                    }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                {form(item, i)}
              </div>
            ))}
            <button
              className={s.secondary}
              onClick={() => update({ ...profile, [repeated]: [...profile[repeated], empty[repeated]] })}
            >
              <Plus size={16} /> Add {singular[repeated]}
            </button>
          </>
        ) : active === "skills" ? (
          <>
            <textarea
              rows={4}
              aria-label="Skills"
              placeholder="Design systems, Figma, TypeScript"
              value={profile.skills.join(",")}
              onChange={(e) => update({ ...profile, skills: e.target.value.split(/[,\n]/) })}
            />
            <div className={s.tags}>
              {profile.skills.map(
                (skill, i) =>
                  skill.trim() && (
                    <button
                      key={i}
                      aria-label={"Remove " + skill.trim()}
                      onClick={() => update({ ...profile, skills: profile.skills.filter((_, j) => i !== j) })}
                    >
                      {skill.trim()}
                      <X size={13} />
                    </button>
                  ),
              )}
            </div>
          </>
        ) : (
          form(active === "personal" ? profile : profile[active])
        )}
        {next && (
          <div className={s.footer}>
            <button className={s.link} onClick={() => go(next.id)}>
              Next · {next.name}
              <ArrowRight size={15} />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
