import type {
  CvData,
  WorkEntry,
  EducationEntry,
  SkillEntry,
  LanguageEntry,
  CertificateEntry,
  HobbyEntry,
  LanguageLevel,
} from "~/types/cv.types";
import { createEmptyCvData, generateId } from "~/types/cv.types";

const HEADING_MAP: Record<string, string[]> = {
  summary: ["profiel", "samenvatting", "summary", "profile"],
  work: ["werkervaring", "ervaring", "work experience", "experience"],
  education: ["opleiding", "studies", "education"],
  skills: [
    "vaardigheden",
    "skills",
    "competenties",
    "technical skills",
    "soft skills",
    "technische skills",
  ],
  languages: ["talen", "languages"],
  certificates: ["certificaten", "certifications", "cursussen", "courses"],
  hobbies: ["interesses", "hobbies", "interests"],
};

const LABEL_MAP: Record<string, string[]> = {
  name: ["naam"],
  firstName: ["voornaam"],
  lastName: ["achternaam"],
  email: ["e-mailadres", "e-mail", "email"],
  phone: ["telefoonnummer", "telefoon", "gsm", "mobiel", "tel", "tel."],
  linkedin: ["linkedin", "linkedin url", "linkedin-url"],
  website: [
    "website",
    "portfolio",
    "site",
    "web",
    "laatste project",
    "project",
  ],
  dateOfBirth: ["geboortedatum", "geboorte datum", "date of birth"],
  placeOfBirth: ["geboorteplaats", "plaats van geboorte", "place of birth"],
  nationality: ["nationaliteit", "nationality"],
  driverLicense: ["rijbewijs", "driver license", "driving license"],
  address: ["adres", "address", "straat"],
  postalCode: ["postcode", "postal code", "postcode & woonplaats"],
  city: ["stad", "woonplaats", "plaats", "city"],
};

type SectionKey = keyof typeof HEADING_MAP | "preamble";

type DateRange = {
  startDate: string;
  endDate: string;
  current: boolean;
};

export function useLocalCvParser() {
  function parseCvText(rawText: string): CvData {
    const cv = createEmptyCvData();
    const lines = normalizeLines(rawText);
    const sections = splitIntoSections(lines);

    parsePersonalInfo(sections.preamble ?? [], cv);

    cv.summary = extractParagraph(sections.summary ?? []);

    cv.workExperience = parseWorkExperience(sections.work ?? []);
    cv.education = parseEducation(sections.education ?? []);
    cv.skills = parseSkills(sections.skills ?? []);
    cv.languages = parseLanguages(sections.languages ?? []);
    cv.certificates = parseCertificates(sections.certificates ?? []);
    cv.hobbies = parseHobbies(sections.hobbies ?? []);

    return cv;
  }

  return { parseCvText };
}

function normalizeLines(text: string): string[] {
  const normalized = text.replace(/\r/g, "");
  const withBullets = normalized.replace(/\s*•\s*/g, "\n• ");
  const withSplitLabels = splitMergedLabels(withBullets);
  return withSplitLabels.split("\n").map((line) => line.trim());
}

function splitIntoSections(lines: string[]): Record<SectionKey, string[]> {
  const sections: Record<SectionKey, string[]> = {
    preamble: [],
    summary: [],
    work: [],
    education: [],
    skills: [],
    languages: [],
    certificates: [],
    hobbies: [],
  };

  let current: SectionKey = "preamble";

  for (const line of lines) {
    const heading = detectHeading(line);
    if (heading) {
      current = heading;
      continue;
    }
    sections[current].push(line);
  }

  return sections;
}

function detectHeading(line: string): SectionKey | null {
  const cleaned = line
    .toLowerCase()
    .replace(/[:\-–—]/g, "")
    .trim();
  if (!cleaned || cleaned.length > 40) return null;

  for (const [key, aliases] of Object.entries(HEADING_MAP)) {
    if (
      aliases.some(
        (alias) => cleaned === alias || cleaned.startsWith(`${alias} `),
      )
    ) {
      return key as SectionKey;
    }
  }

  return null;
}

function parsePersonalInfo(lines: string[], cv: CvData) {
  const text = lines.join(" ");
  const labeled = extractLabeledValues(lines);

  const nameValue = labeled.name;
  if (nameValue) {
    const parts = nameValue.split(" ").filter(Boolean);
    if (parts.length >= 2) {
      cv.personalInfo.firstName = parts.slice(0, -1).join(" ");
      cv.personalInfo.lastName = parts.slice(-1).join(" ");
    }
  }

  if (labeled.firstName) cv.personalInfo.firstName = labeled.firstName;
  if (labeled.lastName) cv.personalInfo.lastName = labeled.lastName;

  const email =
    labeled.email || matchFirst(text, /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  if (email) cv.personalInfo.email = email.split(/\s+/)[0];

  const phone = labeled.phone || matchFirst(text, /(\+?\d[\d\s().-]{7,}\d)/);
  if (phone) cv.personalInfo.phone = cleanPhone(phone);

  const linkedin =
    labeled.linkedin ||
    matchFirst(
      text,
      /(https?:\/\/)?(www\.)?linkedin\.com\/in\/[A-Za-z0-9\-_/]+/i,
    );
  if (linkedin) cv.personalInfo.linkedin = sanitizeUrl(linkedin);

  const website =
    labeled.website ||
    matchFirst(
      text,
      /(https?:\/\/)?(www\.)?[a-z0-9-]+\.[a-z]{2,}(?:\/[\w\-./?%&=]*)?/i,
    );
  if (
    website &&
    !website.includes("@") &&
    !website.includes("linkedin.com") &&
    !looksLikeEmailDomain(website)
  ) {
    cv.personalInfo.website = sanitizeUrl(website);
  }

  const birthDate =
    labeled.dateOfBirth ||
    matchFirst(text, /(\b\d{1,2}[./-]\d{1,2}[./-]\d{4}\b)/);
  if (birthDate) cv.personalInfo.dateOfBirth = birthDate;

  const nationality =
    labeled.nationality ||
    matchLabelValue(lines, ["nationaliteit", "nationality"]);
  if (nationality) cv.personalInfo.nationality = nationality;

  const placeOfBirth =
    labeled.placeOfBirth ||
    matchLabelValue(lines, [
      "geboorteplaats",
      "plaats van geboorte",
      "place of birth",
    ]);
  if (placeOfBirth) cv.personalInfo.placeOfBirth = placeOfBirth;

  const driverLicense =
    labeled.driverLicense ||
    matchLabelValue(lines, ["rijbewijs", "driver license", "driving license"]);
  if (driverLicense) cv.personalInfo.driverLicense = driverLicense;

  if (labeled.address) cv.personalInfo.address = labeled.address;
  if (labeled.postalCode) cv.personalInfo.postalCode = labeled.postalCode;
  if (labeled.city) cv.personalInfo.city = labeled.city;

  if (cv.personalInfo.postalCode && !cv.personalInfo.city) {
    const split = splitPostalCity(cv.personalInfo.postalCode);
    if (split.postalCode) cv.personalInfo.postalCode = split.postalCode;
    if (split.city) cv.personalInfo.city = split.city;
  }

  if (!labeled.address || !labeled.postalCode || !labeled.city) {
    const { postalCode, city, address } = findAddress(lines);
    if (!cv.personalInfo.postalCode && postalCode)
      cv.personalInfo.postalCode = postalCode;
    if (!cv.personalInfo.city && city) cv.personalInfo.city = city;
    if (!cv.personalInfo.address && address) cv.personalInfo.address = address;
  }

  if (!cv.personalInfo.firstName || !cv.personalInfo.lastName) {
    const nameLine = findNameLine(lines);
    if (nameLine) {
      const parts = nameLine.split(" ").filter(Boolean);
      if (parts.length >= 2) {
        cv.personalInfo.firstName = parts.slice(0, -1).join(" ");
        cv.personalInfo.lastName = parts.slice(-1).join(" ");
      }
    }
  }
}

function findNameLine(lines: string[]): string | null {
  for (const line of lines) {
    if (!line) continue;
    if (line.includes("@")) continue;
    if (/\d/.test(line)) continue;
    if (detectHeading(line)) continue;
    if (/[•,/:|]/.test(line)) continue;
    const words = line.split(" ").filter(Boolean);
    if (words.length >= 2 && words.length <= 4 && line.length <= 40)
      return line;
  }
  return null;
}

function findAddress(lines: string[]): {
  postalCode: string;
  city: string;
  address: string;
} {
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line) continue;
    const match = line.match(/\b(\d{4})\s+([A-Za-zÀ-ÿ'\-\s]+)\b/);
    if (match) {
      const address =
        lines[i - 1] && !detectHeading(lines[i - 1]) ? lines[i - 1] : "";
      return {
        postalCode: match[1],
        city: match[2].trim(),
        address: address.trim(),
      };
    }
  }
  return { postalCode: "", city: "", address: "" };
}

function extractParagraph(lines: string[]): string {
  return lines.filter(Boolean).join(" ");
}

function splitMergedLabels(text: string): string {
  const labelAliases = getAllAliases();
  if (labelAliases.length === 0) return text;

  const pattern = labelAliases
    .map((alias) =>
      alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+"),
    )
    .join("|");

  const regex = new RegExp(`([^\n])(?=(${pattern})\\s*[:\\-–—])`, "gi");
  return text.replace(regex, "$1\n");
}

function extractLabeledValues(lines: string[]) {
  const values: Record<string, string> = {};
  const aliasToKey = buildAliasMap();
  const regex = buildLabelRegex(aliasToKey);
  const allAliases = getAllAliases();

  for (const line of lines) {
    if (!line) continue;
    const matches = [...line.matchAll(regex)];
    if (matches.length === 0) continue;

    for (let i = 0; i < matches.length; i++) {
      const match = matches[i];
      const label = (match[1] ?? "").toLowerCase();
      const key = aliasToKey[label];
      if (!key) continue;

      const start = (match.index ?? 0) + match[0].length;
      const end =
        i + 1 < matches.length
          ? (matches[i + 1].index ?? line.length)
          : line.length;
      const rawValue = line.slice(start, end).trim();
      const cleaned = stripEmbeddedLabels(
        rawValue
          .replace(/^[\s:;-]+/, "")
          .replace(/[|•]+$/g, "")
          .trim(),
        allAliases,
      );
      if (!cleaned) continue;

      if (!values[key]) values[key] = cleaned;
    }
  }

  return values as {
    name?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    linkedin?: string;
    website?: string;
    dateOfBirth?: string;
    placeOfBirth?: string;
    nationality?: string;
    driverLicense?: string;
    address?: string;
    postalCode?: string;
    city?: string;
  };
}

function buildAliasMap(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const [key, aliases] of Object.entries(LABEL_MAP)) {
    for (const alias of aliases) {
      map[alias.toLowerCase()] = key;
    }
  }
  return map;
}

function buildLabelRegex(aliasToKey: Record<string, string>): RegExp {
  const aliases = Object.keys(aliasToKey)
    .sort((a, b) => b.length - a.length)
    .map((alias) =>
      alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+"),
    );
  return new RegExp(`\\b(${aliases.join("|")})\\b\\s*[:\\-–—]?\\s*`, "gi");
}

function getAllAliases(): string[] {
  return [
    ...Object.values(LABEL_MAP).flat(),
    ...Object.values(HEADING_MAP).flat(),
  ]
    .map((alias) => alias.toLowerCase())
    .sort((a, b) => b.length - a.length);
}

function stripEmbeddedLabels(value: string, aliases: string[]): string {
  const lower = value.toLowerCase();
  let cutIndex = value.length;

  for (const alias of aliases) {
    const idx = lower.indexOf(alias);
    if (idx > 0 && idx < cutIndex) cutIndex = idx;
  }

  const trimmed = value.slice(0, cutIndex).trim();
  return trimmed || value.trim();
}

function parseWorkExperience(lines: string[]): WorkEntry[] {
  const blocks = splitBlocks(lines);
  return blocks.map((block) => parseWorkBlock(block));
}

function parseWorkBlock(block: string[]): WorkEntry {
  const text = block.join(" ");
  const dateRange = parseDateRange(text);

  const header = block[0] ?? "";
  const headerParts = header.split(" - ").map((p) => p.trim());

  const position = headerParts[0] ?? "";
  const company =
    headerParts.length > 1
      ? headerParts.slice(1).join(" - ")
      : (block[1] ?? "");

  const descriptionLines =
    headerParts.length > 1 ? block.slice(1) : block.slice(2);

  return {
    id: generateId(),
    company: company || "",
    position: position || "",
    startDate: dateRange.startDate,
    endDate: dateRange.endDate,
    current: dateRange.current,
    location: "",
    description: descriptionLines.filter(Boolean).join(" "),
    achievements: [],
  };
}

function parseEducation(lines: string[]): EducationEntry[] {
  const blocks = splitBlocks(lines);
  return blocks.map((block) => parseEducationBlock(block));
}

function parseEducationBlock(block: string[]): EducationEntry {
  const text = block.join(" ");
  const dateRange = parseDateRange(text);

  const degreeLine = block[0] ?? "";
  const institutionLine = block[1] ?? "";

  return {
    id: generateId(),
    institution: institutionLine,
    fieldOfStudy: degreeLine,
    degree: "",
    startDate: dateRange.startDate,
    endDate: dateRange.endDate,
    current: dateRange.current,
    location: "",
    grade: "",
    description: block.slice(2).filter(Boolean).join(" "),
  };
}

function parseSkills(lines: string[]): SkillEntry[] {
  const items = extractListItems(lines);
  return items.map((name) => ({
    id: generateId(),
    name,
    level: "intermediate",
    category: "technical",
  }));
}

function parseLanguages(lines: string[]): LanguageEntry[] {
  const items = extractListItems(lines);
  return items.map((item) => {
    const parts = item
      .split(/[-:()]/)
      .map((p) => p.trim())
      .filter(Boolean);
    const language = parts[0] ?? item;
    const levelRaw = parts.slice(1).join(" ").toLowerCase();
    const level = normalizeLanguageLevel(levelRaw);
    return {
      id: generateId(),
      language,
      level,
    };
  });
}

function parseCertificates(lines: string[]): CertificateEntry[] {
  const items = extractListItems(lines);
  return items.map((name) => ({
    id: generateId(),
    name,
    issuer: "",
    date: "",
    credentialId: "",
    url: "",
  }));
}

function parseHobbies(lines: string[]): HobbyEntry[] {
  const items = extractListItems(lines);
  return items.map((name) => ({ id: generateId(), name }));
}

function extractListItems(lines: string[]): string[] {
  const items: string[] = [];
  for (const line of lines) {
    if (!line) continue;
    const cleaned = line.replace(/^[-•*]\s*/, "").trim();
    if (!cleaned) continue;
    if (cleaned.includes(",")) {
      for (const part of cleaned.split(",")) {
        const item = part.trim();
        if (item) items.push(item);
      }
    } else if (cleaned.includes(";")) {
      for (const part of cleaned.split(";")) {
        const item = part.trim();
        if (item) items.push(item);
      }
    } else {
      items.push(cleaned);
    }
  }
  return items;
}

function splitBlocks(lines: string[]): string[][] {
  const blocks: string[][] = [];
  let current: string[] = [];

  for (const line of lines) {
    if (!line) {
      if (current.length > 0) {
        blocks.push(current);
        current = [];
      }
      continue;
    }
    current.push(line);
  }

  if (current.length > 0) blocks.push(current);
  return blocks;
}

function parseDateRange(text: string): DateRange {
  const normalized = text
    .replace(/–/g, "-")
    .replace(/to/gi, "-")
    .replace(/t\/m/gi, "-");

  const monthYear = normalized.match(
    /(\b\d{1,2}[./-]\d{4})\s*-\s*(\b\d{1,2}[./-]\d{4}|heden|present|current)/i,
  );
  if (monthYear) {
    return {
      startDate: monthYear[1],
      endDate: normalizeEndDate(monthYear[2]),
      current: isCurrentLabel(monthYear[2]),
    };
  }

  const yearRange = normalized.match(
    /(\b\d{4})\s*-\s*(\b\d{4}|heden|present|current)/i,
  );
  if (yearRange) {
    return {
      startDate: yearRange[1],
      endDate: normalizeEndDate(yearRange[2]),
      current: isCurrentLabel(yearRange[2]),
    };
  }

  return { startDate: "", endDate: "", current: false };
}

function normalizeEndDate(value: string): string {
  const cleaned = value.toLowerCase();
  if (isCurrentLabel(cleaned)) return "heden";
  return value;
}

function isCurrentLabel(value: string): boolean {
  return ["heden", "present", "current"].includes(value.toLowerCase());
}

function matchFirst(text: string, regex: RegExp): string | "" {
  const match = text.match(regex);
  return match ? match[0] : "";
}

function matchLabelValue(lines: string[], labels: string[]): string {
  for (const line of lines) {
    const lower = line.toLowerCase();
    for (const label of labels) {
      if (lower.includes(label)) {
        const parts = line.split(":");
        if (parts.length > 1) return parts.slice(1).join(":").trim();
        return line.replace(new RegExp(label, "i"), "").trim();
      }
    }
  }
  return "";
}

function cleanPhone(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function sanitizeUrl(value: string): string {
  if (value.startsWith("http")) return value;
  return `https://${value}`;
}

function looksLikeEmailDomain(value: string): boolean {
  return [
    "gmail.com",
    "outlook.com",
    "hotmail.com",
    "yahoo.com",
    "icloud.com",
  ].some((domain) => value.includes(domain));
}

function splitPostalCity(value: string): { postalCode: string; city: string } {
  const match = value.match(/\b(\d{4})\s*([A-Za-zÀ-ÿ'\-\s]+)\b/);
  if (!match) return { postalCode: value, city: "" };
  return { postalCode: match[1], city: match[2].trim() };
}

function normalizeLanguageLevel(raw: string): LanguageLevel {
  const cleaned = raw.toLowerCase();
  if (cleaned.includes("moedertaal") || cleaned.includes("native"))
    return "moedertaal";
  if (cleaned.includes("vloeiend") || cleaned.includes("fluent"))
    return "vloeiend";
  if (cleaned.includes("gevorderd") || cleaned.includes("advanced"))
    return "gevorderd";
  if (cleaned.includes("basis") || cleaned.includes("basic")) return "basis";
  if (cleaned.includes("beginner")) return "beginner";
  return "vloeiend";
}
