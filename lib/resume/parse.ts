import type { Education, Experience, Project } from "@/types/portfolio";
import type { PersonalNotes, Profile } from "@/lib/profile";

const headings = {
  bio: "summary|professional summary|executive summary|career summary|personal summary|about|about me|profile|personal profile|professional profile|objective|career objective|overview|summary of qualifications|career highlights|personal statement|professional objective|profile summary|professional overview|about myself",
  skills:
    "skills|skill set|skillset|technical skills|technology stack|technical proficiencies|technical expertise|core skills|core competencies|tools & technologies|technologies|tech stack|expertise|key skills|competencies|professional skills|soft skills|hard skills|programming languages|technical skills & tools|technical competencies|computer skills|technical knowledge|skills & abilities|tools & skills|skills & expertise|technical skill set|skills & interests|technologies & tools|technical stack|relevant skills",
  experience:
    "experience|work|professional experience|relevant experience|industrial experience|work experience|work history|employment|employment history|career history|professional background|internships|internship experience|industry experience|work experiences|professional experiences|positions held|work experience & internships|professional history|employment experience|internships & experience|experience & internships|professional work experience|industrial training|career experience|job history",
  education:
    "education|academics|educational background|educational qualifications|academic background|academic qualifications|qualifications|education & training|academic details|education details|educational details|academic credentials|educational qualification|academic qualification|educational history|academic history",
  projects:
    "projects|project work|project experience|key projects|selected projects|personal projects|professional projects|academic projects|side projects|recent projects|featured projects|technical projects|selected work|portfolio projects|project details|projects & research|projects & contributions|project highlights|notable projects|projects undertaken|selected personal projects",
  certifications:
    "certifications|certificates|licenses & certifications|courses|certification|training|courses & certifications|professional certifications|licenses|certifications & courses|trainings & certifications|training & certifications",
  languages: "languages|spoken languages|languages known|languages spoken|language proficiency",
  awards:
    "awards|achievements|accomplishments|awards & honors|honors & awards|honours & awards|awards & achievements|honors",
  additional:
    "publications|volunteering|volunteer experience|leadership|leadership experience|interests|hobbies|references|activities|extracurricular activities|additional information|positions of responsibility|coursework|research|patents|volunteer work|declaration",
  contact:
    "contact|contact information|contact details|personal details|links|social links|socials|personal information|connect",
};

type Section = keyof typeof headings;
const key = (s: string) =>
  s
    .toLowerCase()
    .replace(/\band\b/g, "&")
    .replace(/[\s:._\-–—|]/g, "");
const titles = new Map(
  Object.entries(headings).flatMap(([section, names]) =>
    names.split("|").map((name) => [key(name), section as Section] as const),
  ),
);
const strip = (line: string) => line.replace(/^[•●▪◦*◆■‣►–—\s|:]+|^-\s+|[\s|,:;–—-]+$/gu, "").trim();
const isBullet = (s: string) => /^(?:[•●▪◦*◆■‣►–—]|-\s)/.test(s);
const role =
  /\b(engineer|developer|specialist|architect|intern|designer|researcher|analyst|manager|director|executive|lead|consultant|scientist|programmer|founder|officer|freelancer|writer|student|accountant|coordinator|assistant|teacher|nurse|marketing|administrator|professor|associate|technician|strategist|c[tefo]o|recruiter|editor|artist|sales|lawyer|trainee|entrepreneur|devops|sde|swe|product design)\b/i;
const school =
  /\b(university|college|institute|school|academy|polytechnic|iit|nit|iiit|bits|mit|universidad|université|university of)\b/i;
const degree =
  /\b(bachelor|master|doctor|b\.?\s?(?:sc|tech|s|e|a|com|des|ca)|m\.?\s?(?:sc|tech|s|e|a|ba|ca|phil)|ph\.?d|diploma|degree|intermediate|class (?:x|12|10)|hsc|ssc|associate of)\b/i;
const grade =
  /(?:(?:cgpa|gpa|percentage|score|grade|marks|aggregate)\s*[:=-]?\s*(?:[a-f][+-]?|\d{1,3}(?:\.\d+)?(?:\s*\/\s*\d+(?:\.\d+)?)?%?)|\d{1,3}(?:\.\d+)?\s*%)/i;
const year = "(?:19|20)\\d\\d";
const date =
  "(?:(?:(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?[ ,/'’\\-]*|(?:0?[1-9]|1[0-2])[/.-])?" +
  year +
  "(?:[/.](?:0?[1-9]|1[0-2]))?)";
const range = new RegExp(
  "\\b" +
    date +
    "\\s*(?:[‐–—−-]|to|through|until)\\s*(?:" +
    date +
    "|present|current(?:ly)?|ongoing|now|date|till date)\\b",
  "i",
);
const single = new RegExp("\\b(?:(?:expected|graduated|since|class of)[: ]+)?" + date + "\\b", "i");
const email = /[\w.%+-]+@[\w.-]+\.[a-z]{2,}/i;
const phone = /(?:\+?\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)|\d{2,4})[\s.-]?\d{2,5}[\s.-]?\d{3,5}(?:[\s.-]\d{2,4})?/g;
const address =
  /^(?:[\p{L} .'-]+,\s*){1,2}[\p{L} .'-]+$|^(?:remote|hybrid|on-site|india|usa|canada|london|bengaluru|bangalore|chennai|hyderabad|mumbai|new york|delhi|pune|san francisco|berlin|dubai|singapore)$/iu;
const separator = /\s*(?:\||[•●▪◆│·]|[\t])\s*|\s+(?:[-–—]|at|@)\s+|\s{3,}/i;
const web =
  /(?:https?:\/\/|www\.)[^\s|<>•]+|(?:[\w-]+\.)+(?:com|dev|io|me|co|in|net|org|app|site|tech|ai|design|xyz|so|uk)\b(?:\/[^\s|<>•]*)?/gi;
const links = (s: string) =>
  (s.replace(new RegExp(email.source, "gi"), "").match(web) ?? [])
    .map((raw) => {
      const url = raw.replace(/[),.;\]]+$/, "");
      return /^https?:/i.test(url) ? url : "https://" + url;
    })
    .filter((url) => URL.canParse(url));
const unique = (items: string[]) => [...new Map(items.map((s) => [s.toLowerCase(), s])).values()];

function sectionTitle(line: string) {
  return titles.get(key(strip(line.split(":", 1)[0])));
}

const programming = (s: string) =>
  /\b(?:go|python|java|typescript|javascript|golang|rust|sql|ruby|php|swift|kotlin|scala|html|css)\b|C[+#]/i.test(
    s,
  );

function sections(text: string) {
  const groups: Record<Section, string[]> = {
    bio: [],
    skills: [],
    experience: [],
    education: [],
    projects: [],
    certifications: [],
    languages: [],
    awards: [],
    additional: [],
    contact: [],
  };
  let current: Section = "contact";
  for (const raw of text.split(/\r\n?|\n/)) {
    const line = raw
      .trim()
      .replace(/[📍📧☎📞🔗✉🌐️]/gu, " ")
      .replace(/^[#>]+\s*/, "")
      .replace(/[\u200B-\u200D\uFEFF]/g, "")
      .replace(/[\uE000-\uF8FF]/g, " ")
      .trim();
    if (!line || /^(?:page\s*)?\d{1,2}(?:\s*(?:of|\/)\s*\d{1,2})?$/i.test(line)) continue;
    if (
      /^(?:e-?mail|tel|phone|mobile|linkedin|address|location|full name|name|designation)\s*:/i.test(line)
    ) {
      groups.contact.push(line);
      continue;
    }
    const title = sectionTitle(line.replace(/^\d{1,2}[.)]\s*/, ""));
    // A project can carry its own tech stack. Keep it attached to that entry.
    if (current === "projects" && title === "skills" && /^(?:tech stack|technologies)\s*:/i.test(line)) {
      groups.projects.push(line);
      continue;
    }
    // Also recognize clearly dated jobs and qualifications without a heading.
    if (!title && current === "contact" && range.test(line) && role.test(line)) current = "experience";
    if (
      !title &&
      (current === "contact" || current === "experience") &&
      !isBullet(line) &&
      single.test(line) &&
      (school.test(line) || degree.test(line)) &&
      !role.test(line)
    )
      current = "education";
    if (title === "languages" && current === "skills" && programming(line)) {
      groups.skills.push(line);
      continue;
    }
    if (title) {
      current = title;
      if (title === "additional") groups[current].push(strip(line.split(":")[0]));
      if (!line.includes(":")) continue;
      const rest = line.slice(line.indexOf(":") + 1).trim();
      if (rest) groups[current].push(rest);
    } else groups[current].push(line);
  }
  return groups;
}

const category =
  /^(?:programming languages|languages|libraries|tools|frameworks|cloud|platforms|databases|front[- ]?end|back[- ]?end|devops|technologies|tech(?: stack)?|stack|skills|built with|tools used|technologies used|environment)\s*:/i;
function tokens(raw: string) {
  const values: string[] = [];
  for (const line of raw.split(/[\n;|•●▪◆·]/)) {
    const clean = strip(line).replace(/^[^:]{1,48}:\s*/, "");
    if (!clean || clean.length > 600 || email.test(clean) || links(clean).length) continue;
    let items = clean.split(/,(?![^()]*\))|\s+\/\s+|\s{2,}|\t/);
    if (
      items.length === 1 &&
      /^(?:\S+ ){2,}\S+$/.test(clean) &&
      clean
        .split(" ")
        .every((word) =>
          /^(?:java|python|c\+\+|c#|css3?|html5?|go|aws|git|sql|r|ruby|docker|react(?:\.js)?|node\.?js|linux|typescript|javascript|next\.?js|mongodb|mysql|figma|excel|rust|kotlin|swift|redis|angular|php|vue|express)$/i.test(
            word,
          ),
        )
    ) {
      items = clean.split(" ");
    }
    values.push(...items.map(strip).filter((item) => item && item.length < 80));
  }
  return unique(values);
}

function history(lines: string[], academic: boolean) {
  if (!lines.length) return [];
  // Dates can precede a title, sit in a right-aligned column, or follow the employer.
  // Attach each date to nearby short header lines without consuming the previous entry.
  const anchors: number[] = [];
  const dateOf = (line: string) => {
    if (isBullet(line) && (line.length > 75 || !range.test(line))) return "";
    if (/^(?:built|led|achieved|developed|created|managed|grew|awarded|delivered)\b/i.test(line)) return "";
    return (
      line.match(range)?.[0] ||
      (academic || (line.length < 60 && !isBullet(line)) ? line.match(single)?.[0] : "") ||
      ""
    );
  };
  lines.forEach((s, i) => {
    if (dateOf(s)) anchors.push(i);
  });
  const starts = [0];
  const heading = (s: string) => (academic ? school.test(s) || degree.test(s) : role.test(s));
  if (anchors.length) {
    const offset = Math.min(anchors[0], 2);
    for (const [i, anchor] of anchors.entries()) {
      if (!i) continue;
      const floor = anchors[i - 1] + 1;
      let start = anchor;
      for (let j = anchor - 1; j >= floor && anchor - j <= 3; j--) {
        const s = lines[j];
        if (isBullet(s) || s.length > 100 || grade.test(s) || (/\.$/.test(s) && !/Inc\.$/.test(s))) break;
        if (
          anchor - j <= offset ||
          (heading(s) && !heading(strip(lines[anchor].replace(dateOf(lines[anchor]), ""))))
        )
          start = j;
      }
      starts.push(start);
    }
  } else {
    lines.forEach((line, i) => {
      if (
        i > 0 &&
        !isBullet(line) &&
        (academic ? school.test(line) : role.test(line)) &&
        lines.slice(starts.at(-1), i).some((s) => (academic ? school.test(s) : role.test(s)))
      )
        starts.push(i);
    });
  }

  return starts.map((start, index) => {
    const block = lines.slice(start, starts[index + 1]);
    const duration = block.map(dateOf).find(Boolean) || "";
    const score = academic ? block.join(" ").match(grade)?.[0] || "" : "";
    const header: string[] = [],
      details: string[] = [];
    let location = "";
    for (const original of block) {
      const line = strip(
        original
          .replace(duration, "")
          .replace(score, "")
          .replace(/\(\s*\)/g, ""),
      );
      if (!line) continue;
      if (
        details.length ||
        (isBullet(original) && header.length >= 1 && !heading(line)) ||
        line.length > 140
      ) {
        details.push(original);
        continue;
      }
      const parts = line
        .replace(
          /^(?:company|employer|role|job title|position|designation|school|college|institution|university|qualification|degree|location|duration|dates?)\s*:\s*/i,
          "",
        )
        .split(separator)
        .map(strip)
        .filter(Boolean);
      for (const part of parts) {
        if (header.length && !location && address.test(part) && !heading(part) && part.length < 54)
          location = part;
        else if (header.length < 2) header.push(part);
        else details.push(part);
      }
    }
    if (header.length === 1 && header[0].includes(",")) {
      const [first, ...tail] = header[0].split(/,\s*/);
      if (heading(first) || heading(tail.join(" "))) header.splice(0, 1, first, tail.join(", "));
    }
    let [primary = "", secondary = ""] = header;
    if (
      academic
        ? school.test(primary) || (degree.test(secondary) && !degree.test(primary))
        : !role.test(primary) && (role.test(secondary) || !secondary)
    ) {
      [primary, secondary] = [secondary, primary];
    }
    const parts = secondary.split(/,\s+/);
    if (
      !location &&
      parts.length > 1 &&
      !/^(inc|ltd|llc|corp|pvt|co|plc)\b/i.test(parts[1]) &&
      !role.test(parts[1])
    ) {
      secondary = parts[0];
      location = parts.slice(1).join(", ");
    }
    return { primary, secondary, duration, location, score, description: details.join("\n") };
  });
}

function projects(lines: string[]): Project[] {
  const result: Project[] = [];
  let current: Project | undefined;
  for (const raw of lines) {
    const text = strip(raw).replace(/^(?:project\s*)?\d+[.)]\s*/i, "");
    const urls = links(text);
    const label = strip(
      text
        .replace(web, "")
        .replace(/\b(?:github|live demo|demo|source code|link|repository)\s*[:(]?\s*\)?$/i, ""),
    );
    const tech = category.test(label);
    const newTitle =
      label.length > 0 &&
      !tech &&
      !isBullet(raw) &&
      !/^description:/i.test(label) &&
      (separator.test(label) ||
        /^(?:project|title)\s*:/i.test(label) ||
        (label.length < 55 &&
          !/[.!]$/.test(label) &&
          !/^(?:built|designed|implemented|developed|created|used|led|managed|using)\b/i.test(label)));
    if (!current || (newTitle && (current.title || current.desc))) {
      current = { title: "", desc: "", link: "", github: "", tech: [] };
      result.push(current);
    }
    for (const url of urls) {
      if (new URL(url).hostname.endsWith("github.com")) current.github ||= url;
      else current.link ||= url;
    }
    if (!label) continue;
    if (tech) current.tech = unique([...current.tech, ...tokens(label)]);
    else if (!current.title) {
      const [name, ...tail] = label.replace(/^(?:project|title)\s*:\s*/i, "").split(separator);
      const parts = name.split(/:\s+|\s+\((?=[^)]{1,70}\)$)/);
      current.title = strip(parts[0]);
      const rest = [...parts.slice(1), ...tail].join(", ").replace(/\)$/, "");
      if (rest.length > 65 || (rest.split(" ").length > 6 && !rest.includes(","))) current.desc = rest;
      else if (rest && !range.test(rest)) current.tech = tokens(rest);
    } else {
      current.desc = [current.desc, label.replace(/^description:\s*/i, "")].filter(Boolean).join("\n");
    }
  }
  return result;
}

export function parseResume(raw: string): Profile {
  if (raw.length > 120000) throw new Error("This résumé is too long. Paste the sections you want to import.");
  if (raw.split(/\r?\n/).some((line) => line.length > 5000) || raw.includes("\0")) {
    throw new Error("This text doesn’t look like a résumé. Check the file or paste shorter sections.");
  }
  const text = raw
    .normalize("NFKC")
    .replace(/\u00ad/g, "")
    .replace(/\u00a0/g, " ");
  const groups = sections(text);
  const contact = groups.contact.join("\n");
  const contactLinks = links(contact);
  const first = text.split("\n").slice(0, 12).join("\n");
  const mail = contact.match(email)?.[0] || text.match(email)?.[0] || "";
  const phones = (contact + "\n" + first).match(phone) || [];
  const number =
    phones.find((s) => {
      const digits = s.replace(/\D/g, "").length;
      return digits >= 9 && digits <= 15 && !range.test(s);
    }) || "";
  const socials: Profile["socials"] = { github: "", linkedin: "", twitter: "", leetcode: "", resume: "" };
  let website = "";
  for (const href of unique([...contactLinks, ...links(text)])) {
    const { hostname, pathname } = new URL(href);
    const host = hostname.replace(/^www\./, "");
    if (host === "linkedin.com" || host.endsWith(".linkedin.com")) socials.linkedin ||= href;
    else if (host === "github.com" && pathname.split("/").filter(Boolean).length === 1)
      socials.github ||= href;
    else if (host === "twitter.com" || host === "x.com") socials.twitter ||= href;
    else if (host === "leetcode.com") socials.leetcode ||= href;
    else if (contactLinks.includes(href) && host !== "github.com") website ||= href;
  }
  const info = groups.contact
    .flatMap((line) =>
      line
        .replace(email, "|")
        .replace(web, "|")
        .replace(number || "\0", "|")
        .split(separator)
        .map(strip),
    )
    .filter(
      (s) =>
        s &&
        !/^(?:linkedin|website|github|portfolio|twitter|email|e-mail|phone|address|mobile|contact|contact me|links|resume|curriculum vitae|cv|tel|https?)$/i.test(
          s,
        ),
    );
  const explicit = (label: string) =>
    info
      .find((s) => new RegExp("^(" + label + ")\\s*:", "i").test(s))
      ?.split(":")
      .slice(1)
      .join(":")
      .trim();
  const location =
    explicit("location|based in|address|city") || info.find((s) => address.test(s) && !role.test(s)) || "";
  const title =
    explicit("role|job title|title|designation") ||
    info.find((s) => role.test(s) && s.length < 90 && !s.includes(":")) ||
    "";
  const name =
    explicit("name|full name") ||
    info.find(
      (s) =>
        s !== location &&
        s !== title &&
        /^[\p{L}][\p{L}\p{M} .’'\-]{1,55}$/u.test(s) &&
        s.split(/\s+/).length <= 6 &&
        !school.test(s),
    ) ||
    "";
  const experience: Experience[] = history(groups.experience, false).map(
    ({ primary, secondary, ...rest }) => ({
      role: primary,
      company: secondary,
      duration: rest.duration,
      location: rest.location,
      description: rest.description,
    }),
  );
  const education: Education[] = history(groups.education, true).map(
    ({ primary, secondary, score, ...rest }) => ({
      degree: primary,
      school: secondary,
      grade: score,
      ...rest,
    }),
  );
  const join = (lines: string[]) => lines.map(strip).filter(Boolean).join("\n");
  const notes: PersonalNotes = {
    phone: number,
    website,
    languages: join(groups.languages.filter((line) => !programming(line))),
    awards: join(groups.awards),
    certifications: join(groups.certifications),
    additional: join(groups.additional),
  };
  const skills = tokens([...groups.skills, ...groups.languages.filter(programming)].join("\n"));
  const bio =
    groups.bio.join("\n") ||
    groups.contact
      .filter((s) => s.length > 80 && !links(s).length && !email.test(s) && !s.includes(number || "\0"))
      .join("\n");
  return {
    name,
    role: title || experience[0]?.role || "",
    email: mail,
    location,
    bio,
    skills,
    experience,
    education,
    projects: projects(groups.projects),
    socials,
    notes,
  };
}
