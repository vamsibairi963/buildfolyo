import test from "node:test";
import assert from "node:assert/strict";
import { parseResume } from "../lib/resume/parse.ts";
import { orderedText } from "../lib/resume/layout.ts";
import { applyImport, reviewFields } from "../lib/resume/review.ts";
import { portfolioFields, validLinks } from "../lib/profile.ts";

const sample = [
  "Priya Rao",
  "Full Stack Developer",
  "📍 Pune, India | priya+work@example.org | +91 98765 43210",
  "github.com/priya | www.linkedin.com/in/priya | priya.dev",
  "ABOUT ME",
  "I build payment applications.",
  "T E C H N I C A L   S K I L L S",
  "Languages: C++, C#, SQL, Java",
  "Libraries: React • Node.js • React",
  "Employment history",
  "Software Engineer | Cloud Corp | Jan 2022 – Present",
  "• Shipped tools used by 500 teams.",
  "Intern at Acme | 05/2020 - 11/2021",
  "- Reduced testing time by 25%.",
  "Education",
  "University of Mumbai",
  "B.Tech in Computer Science | 2016 - 2020",
  "CGPA: 8.5/10",
  "Academic projects",
  "Portal (React, Node.js)",
  "github.com/priya/portal",
  "- Launched the beta.",
  "Search | Java, SQL",
  "https://search.example.org",
  "Certifications",
  "Cloud Practitioner",
  "Languages",
  "English, Hindi",
  "Honors and awards",
  "Design Challenge",
].join("\n");

test("contacts, Unicode headings, skill punctuation and private sections", () => {
  const p = parseResume(sample);
  assert.equal(p.name, "Priya Rao");
  assert.equal(p.role, "Full Stack Developer");
  assert.equal(p.email, "priya+work@example.org");
  assert.equal(p.location, "Pune, India");
  assert.equal(p.notes.phone, "+91 98765 43210");
  assert.equal(p.notes.website, "https://priya.dev");
  assert.equal(p.socials.github, "https://github.com/priya");
  assert.equal(p.socials.linkedin, "https://www.linkedin.com/in/priya");
  assert.deepEqual(p.skills, ["C++", "C#", "SQL", "Java", "React", "Node.js"]);
  assert.equal(p.notes.languages, "English, Hindi");
  assert.equal(p.notes.awards, "Design Challenge");
  assert.equal(p.notes.certifications, "Cloud Practitioner");
});

test("range dates, multiple jobs, descriptions, academic grades and project links", () => {
  const p = parseResume(sample);
  assert.deepEqual(
    p.experience.map((v) => [v.company, v.role, v.duration]),
    [
      ["Cloud Corp", "Software Engineer", "Jan 2022 – Present"],
      ["Acme", "Intern", "05/2020 - 11/2021"],
    ],
  );
  assert.match(p.experience[1].description, /25%/);
  assert.equal(p.education[0].school, "University of Mumbai");
  assert.equal(p.education[0].grade, "CGPA: 8.5/10");
  assert.equal(p.projects.length, 2);
  assert.deepEqual(p.projects[0].tech, ["React", "Node.js"]);
  assert.equal(p.projects[0].github, "https://github.com/priya/portal");
  assert.equal(p.projects[1].link, "https://search.example.org");
});

test("company-first experience and degree-first education", () => {
  const p = parseResume(
    "WORK EXPERIENCE\nOrbit, Boston, MA\nProduct Designer    2020–Present\n• Created prototypes\nAcme, London\nUX Designer    2018–2020\nEDUCATION\nBSc Design — State University, London | 2018",
  );
  assert.deepEqual(
    p.experience.map((e) => [e.company, e.location]),
    [
      ["Orbit", "Boston, MA"],
      ["Acme", "London"],
    ],
  );
  assert.equal(p.education[0].degree, "BSc Design");
  assert.equal(p.education[0].school, "State University");
  assert.equal(p.education[0].location, "London");
});

test("partial imports have no invented or blank entries", () => {
  assert.deepEqual(reviewFields(parseResume(sample), parseResume("")), []);
  const partial = parseResume("Skills: Rust, Docker");
  assert.deepEqual(
    reviewFields(parseResume(sample), partial).map((r) => r.key),
    ["skills"],
  );
  assert.throws(() => parseResume("c".repeat(120001)), /too long/);
});

test("import selection, preserving lists, repeated import and explicit replacement", () => {
  const first = parseResume(sample);
  first.theme = "dark";
  const incoming = parseResume("Name: Jane Doe\nSkills: Ruby, Java\nEmail: jane@example.org");
  const next = applyImport(first, incoming, ["name", "skills"], true);
  assert.equal(next.name, "Jane Doe");
  assert.equal(next.email, first.email);
  assert.equal(next.theme, first.theme);
  assert.deepEqual(next.skills, [...first.skills, "Ruby"]);
  assert.deepEqual(applyImport(next, incoming, ["skills"], true), next);
  assert.deepEqual(applyImport(first, incoming, ["skills"], false).skills, ["Ruby", "Java"]);
  assert.equal(first.name, "Priya Rao");
});

test("public projection excludes private fields and preserves cleared résumé URL", () => {
  const p = parseResume(sample);
  p.resumeUrl = "https://example.org/old.pdf";
  p.education[0].description = "Robotics";
  const publicData = portfolioFields(p);
  assert(!("notes" in publicData));
  assert.equal(publicData.resumeUrl, "");
  assert.equal(publicData.education[0].description, "Robotics");
  assert.equal(publicData.education[0].grade, "CGPA: 8.5/10");
  assert.equal(validLinks(publicData), true);
  publicData.projects[0].link = "javascript:alert(1)";
  assert.equal(validLinks(publicData), false);
});

test("two-column PDF with interleaved spans keeps the sidebar separate", () => {
  const left = ["Sam Jones", "London", "Skills", "Java", "Rust", "Docker"];
  const right = ["Experience", "Developer", "Studio", "Education", "Central College", "Computer Science"];
  const spans = left.flatMap((text, i) => [
    { x: 230, y: 20 * i, text: right[i], width: 125, height: 11 },
    { x: 25, y: 20 * i, text, width: 75, height: 11 },
  ]);
  const p = parseResume(orderedText(spans, 600));
  assert.deepEqual(p.skills, ["Java", "Rust", "Docker"]);
  assert.equal(p.experience[0].company, "Studio");
  assert.equal(p.education[0].school, "Central College");
});

test("projects keep local stack labels and multi-line details", () => {
  const p = parseResume(
    "Projects\nInventory App\nTech Stack: Node.js, PostgreSQL\n• Reduced manual tasks.\n• Added alerts.\nSkills: Excel",
  );
  assert.equal(p.projects.length, 1);
  assert.deepEqual(p.projects[0].tech, ["Node.js", "PostgreSQL"]);
  assert.match(p.projects[0].desc, /alerts/);
  assert.deepEqual(p.skills, ["Excel"]);
});

test("dates without headings, adjacent single-column entries and mixed language sections", () => {
  const p = parseResume(
    "Lee Wang\nBackend Engineer | Acme | 2022 – 2025\nB.Sc Computer Science | State University | 2021\nLanguages\nPython, Java\nEnglish, Mandarin",
  );
  assert.equal(p.experience[0].role, "Backend Engineer");
  assert.equal(p.education[0].school, "State University");
  assert.deepEqual(p.skills, ["Python", "Java"]);
  assert.equal(p.notes.languages, "English, Mandarin");
});

test("dates above roles and separate school rows remain grouped", () => {
  const p = parseResume(
    "Internships\n2023 - Present\nData Analyst\nCoda\n• Evaluated dashboards\n2019 - 2021\nIntern\nBeta\nEducation\nWest University\nMSc Statistics\n2021 - 2023\nEast College\nBSc Statistics\n2016 - 2019",
  );
  assert.equal(p.experience[1].company, "Beta");
  assert.equal(p.education.length, 2);
  assert.equal(p.education[0].degree, "MSc Statistics");
  assert.equal(p.education[1].school, "East College");
});

test("spoken languages immediately after skills stay private", () => {
  const p = parseResume("Skills: Rust, Go\nLanguages: Hindi, English");
  assert.deepEqual(p.skills, ["Rust", "Go"]);
  assert.equal(p.notes.languages, "Hindi, English");
});
