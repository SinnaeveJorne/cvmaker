import type {
  CvData,
  TemplateId,
  WorkEntry,
  EducationEntry,
  SkillEntry,
  LanguageEntry,
  CertificateEntry,
  HobbyEntry,
  SkillLevel,
  LanguageLevel,
} from "~/types/cv.types";
import { createEmptyCvData, generateId } from "~/types/cv.types";

export function useCsvCvData() {
  function exportCvToCsv(
    cvData: CvData,
    selectedTemplate?: TemplateId,
  ): string {
    const rows: string[][] = [["key", "value"]];

    if (selectedTemplate) rows.push(["selectedTemplate", selectedTemplate]);

    const p = cvData.personalInfo;
    rows.push(["personal.firstName", p.firstName]);
    rows.push(["personal.lastName", p.lastName]);
    rows.push(["personal.dateOfBirth", p.dateOfBirth]);
    rows.push(["personal.placeOfBirth", p.placeOfBirth]);
    rows.push(["personal.nationality", p.nationality]);
    rows.push(["personal.address", p.address]);
    rows.push(["personal.postalCode", p.postalCode]);
    rows.push(["personal.city", p.city]);
    rows.push(["personal.phone", p.phone]);
    rows.push(["personal.email", p.email]);
    rows.push(["personal.linkedin", p.linkedin]);
    rows.push(["personal.website", p.website]);
    rows.push(["personal.driverLicense", p.driverLicense]);
    rows.push(["personal.photo", p.photo]);
    rows.push(["personal.showPhoto", String(p.showPhoto)]);

    rows.push(["summary", cvData.summary]);
    rows.push(["references", cvData.references]);

    cvData.workExperience.forEach((job, index) => {
      rows.push([`work.${index}.company`, job.company]);
      rows.push([`work.${index}.position`, job.position]);
      rows.push([`work.${index}.startDate`, job.startDate]);
      rows.push([`work.${index}.endDate`, job.endDate]);
      rows.push([`work.${index}.current`, String(job.current)]);
      rows.push([`work.${index}.location`, job.location]);
      rows.push([`work.${index}.description`, job.description]);
      rows.push([
        `work.${index}.achievements`,
        JSON.stringify(job.achievements ?? []),
      ]);
    });

    cvData.education.forEach((edu, index) => {
      rows.push([`education.${index}.institution`, edu.institution]);
      rows.push([`education.${index}.fieldOfStudy`, edu.fieldOfStudy]);
      rows.push([`education.${index}.degree`, edu.degree]);
      rows.push([`education.${index}.startDate`, edu.startDate]);
      rows.push([`education.${index}.endDate`, edu.endDate]);
      rows.push([`education.${index}.current`, String(edu.current)]);
      rows.push([`education.${index}.location`, edu.location]);
      rows.push([`education.${index}.grade`, edu.grade]);
      rows.push([`education.${index}.description`, edu.description]);
    });

    cvData.skills.forEach((skill, index) => {
      rows.push([`skills.${index}.name`, skill.name]);
      rows.push([`skills.${index}.level`, skill.level]);
      rows.push([`skills.${index}.category`, skill.category]);
    });

    cvData.languages.forEach((lang, index) => {
      rows.push([`languages.${index}.language`, lang.language]);
      rows.push([`languages.${index}.level`, lang.level]);
    });

    cvData.certificates.forEach((cert, index) => {
      rows.push([`certificates.${index}.name`, cert.name]);
      rows.push([`certificates.${index}.issuer`, cert.issuer]);
      rows.push([`certificates.${index}.date`, cert.date]);
      rows.push([`certificates.${index}.credentialId`, cert.credentialId]);
      rows.push([`certificates.${index}.url`, cert.url]);
    });

    cvData.hobbies.forEach((hobby, index) => {
      rows.push([`hobbies.${index}.name`, hobby.name]);
    });

    return rows.map((row) => row.map(csvEscape).join(",")).join("\n");
  }

  function parseCsvToCv(text: string): {
    cvData: CvData;
    selectedTemplate?: TemplateId;
  } {
    const cvData = createEmptyCvData();
    let selectedTemplate: TemplateId | undefined;

    const lines = text
      .replace(/\r/g, "")
      .split("\n")
      .filter((line) => line.trim() !== "");
    for (let i = 0; i < lines.length; i++) {
      const cols = parseCsvLine(lines[i]);
      if (cols.length < 2) continue;
      const [key, rawValue] = cols;
      if (!key || key.toLowerCase() === "key") continue;
      const value = rawValue ?? "";

      if (key === "selectedTemplate") {
        if (isTemplateId(value)) selectedTemplate = value;
        continue;
      }

      if (key.startsWith("personal.")) {
        const field = key.replace(
          "personal.",
          "",
        ) as keyof CvData["personalInfo"];
        if (field in cvData.personalInfo) {
          if (field === "showPhoto") {
            cvData.personalInfo.showPhoto = value.toLowerCase() === "true";
          } else {
            cvData.personalInfo[field] = value;
          }
        }
        continue;
      }

      if (key === "summary") {
        cvData.summary = value;
        continue;
      }

      if (key === "references") {
        cvData.references = value;
        continue;
      }

      const match = key.match(
        /^(work|education|skills|languages|certificates|hobbies)\.(\d+)\.(.+)$/,
      );
      if (!match) continue;

      const [, section, indexRaw, field] = match;
      const index = Number(indexRaw);
      if (!Number.isFinite(index)) continue;

      if (section === "work") {
        const entry = ensureWorkEntry(cvData.workExperience, index);
        assignWorkField(entry, field, value);
        continue;
      }

      if (section === "education") {
        const entry = ensureEducationEntry(cvData.education, index);
        assignEducationField(entry, field, value);
        continue;
      }

      if (section === "skills") {
        const entry = ensureSkillEntry(cvData.skills, index);
        assignSkillField(entry, field, value);
        continue;
      }

      if (section === "languages") {
        const entry = ensureLanguageEntry(cvData.languages, index);
        assignLanguageField(entry, field, value);
        continue;
      }

      if (section === "certificates") {
        const entry = ensureCertificateEntry(cvData.certificates, index);
        assignCertificateField(entry, field, value);
        continue;
      }

      if (section === "hobbies") {
        const entry = ensureHobbyEntry(cvData.hobbies, index);
        assignHobbyField(entry, field, value);
      }
    }

    return { cvData, selectedTemplate };
  }

  return { exportCvToCsv, parseCsvToCv };
}

function csvEscape(value: string): string {
  const str = value ?? "";
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      const next = line[i + 1];
      if (inQuotes && next === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === "," && !inQuotes) {
      result.push(current);
      current = "";
      continue;
    }

    current += char;
  }

  result.push(current);
  return result.map((value) => value.trim());
}

function isTemplateId(value: string): value is TemplateId {
  return ["antwerpen", "gent", "brussel", "leuven"].includes(value);
}

function ensureWorkEntry(entries: WorkEntry[], index: number): WorkEntry {
  while (entries.length <= index) {
    entries.push({
      id: generateId(),
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      current: false,
      location: "",
      description: "",
      achievements: [],
    });
  }
  return entries[index];
}

function ensureEducationEntry(
  entries: EducationEntry[],
  index: number,
): EducationEntry {
  while (entries.length <= index) {
    entries.push({
      id: generateId(),
      institution: "",
      fieldOfStudy: "",
      degree: "",
      startDate: "",
      endDate: "",
      current: false,
      location: "",
      grade: "",
      description: "",
    });
  }
  return entries[index];
}

function ensureSkillEntry(entries: SkillEntry[], index: number): SkillEntry {
  while (entries.length <= index) {
    entries.push({
      id: generateId(),
      name: "",
      level: "intermediate",
      category: "technical",
    });
  }
  return entries[index];
}

function ensureLanguageEntry(
  entries: LanguageEntry[],
  index: number,
): LanguageEntry {
  while (entries.length <= index) {
    entries.push({
      id: generateId(),
      language: "",
      level: "vloeiend",
    });
  }
  return entries[index];
}

function ensureCertificateEntry(
  entries: CertificateEntry[],
  index: number,
): CertificateEntry {
  while (entries.length <= index) {
    entries.push({
      id: generateId(),
      name: "",
      issuer: "",
      date: "",
      credentialId: "",
      url: "",
    });
  }
  return entries[index];
}

function ensureHobbyEntry(entries: HobbyEntry[], index: number): HobbyEntry {
  while (entries.length <= index) {
    entries.push({
      id: generateId(),
      name: "",
    });
  }
  return entries[index];
}

function assignWorkField(entry: WorkEntry, field: string, value: string) {
  if (field === "current") {
    entry.current = value.toLowerCase() === "true";
    return;
  }
  if (field === "achievements") {
    entry.achievements = parseJsonArray(value);
    return;
  }
  if (field in entry) {
    (entry as Record<string, string>)[field] = value;
  }
}

function assignEducationField(
  entry: EducationEntry,
  field: string,
  value: string,
) {
  if (field === "current") {
    entry.current = value.toLowerCase() === "true";
    return;
  }
  if (field in entry) {
    (entry as Record<string, string>)[field] = value;
  }
}

function assignSkillField(entry: SkillEntry, field: string, value: string) {
  if (field === "level") {
    entry.level = normalizeSkillLevel(value);
    return;
  }
  if (field === "category") {
    entry.category = normalizeSkillCategory(value);
    return;
  }
  if (field in entry) {
    (entry as Record<string, string>)[field] = value;
  }
}

function assignLanguageField(
  entry: LanguageEntry,
  field: string,
  value: string,
) {
  if (field === "level") {
    entry.level = normalizeLanguageLevel(value);
    return;
  }
  if (field in entry) {
    (entry as Record<string, string>)[field] = value;
  }
}

function assignCertificateField(
  entry: CertificateEntry,
  field: string,
  value: string,
) {
  if (field in entry) {
    (entry as Record<string, string>)[field] = value;
  }
}

function assignHobbyField(entry: HobbyEntry, field: string, value: string) {
  if (field === "name") entry.name = value;
}

function parseJsonArray(value: string): string[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed)
      ? parsed.map((item) => String(item))
      : [String(parsed)];
  } catch (_) {
    return value
      .split("|")
      .map((item) => item.trim())
      .filter(Boolean);
  }
}

function normalizeSkillLevel(value: string): SkillLevel {
  const cleaned = value.toLowerCase();
  if (["beginner", "intermediate", "advanced", "expert"].includes(cleaned)) {
    return cleaned as SkillLevel;
  }
  return "intermediate";
}

function normalizeSkillCategory(value: string): SkillEntry["category"] {
  const cleaned = value.toLowerCase();
  if (["technical", "soft", "tool", "other"].includes(cleaned)) {
    return cleaned as SkillEntry["category"];
  }
  return "technical";
}

function normalizeLanguageLevel(value: string): LanguageLevel {
  const cleaned = value.toLowerCase();
  if (
    ["moedertaal", "vloeiend", "gevorderd", "basis", "beginner"].includes(
      cleaned,
    )
  ) {
    return cleaned as LanguageLevel;
  }
  return "vloeiend";
}
