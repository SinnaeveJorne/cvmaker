// ─── Belgian/Dutch CV Type Definitions ───────────────────────────────────────

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  dateOfBirth: string; // DD/MM/YYYY
  placeOfBirth: string;
  nationality: string;
  address: string;
  postalCode: string;
  city: string;
  phone: string;
  email: string;
  linkedin: string;
  website: string;
  driverLicense: string; // e.g. "B", "B + E", ""
  photo: string; // base64 or URL
  showPhoto: boolean;
}

export interface WorkEntry {
  id: string;
  company: string;
  position: string;
  startDate: string; // MM/YYYY
  endDate: string; // MM/YYYY or "heden"
  current: boolean;
  location: string;
  description: string;
  achievements: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  fieldOfStudy: string;
  degree: string; // e.g. "Bachelor", "Master", "HBO", "MBO"
  startDate: string; // YYYY
  endDate: string; // YYYY or "heden"
  current: boolean;
  location: string;
  grade: string;
  description: string;
}

export type SkillLevel = "beginner" | "intermediate" | "advanced" | "expert";

export interface SkillEntry {
  id: string;
  name: string;
  level: SkillLevel;
  category: "technical" | "soft" | "tool" | "other";
}

export type LanguageLevel =
  | "moedertaal"
  | "vloeiend"
  | "gevorderd"
  | "basis"
  | "beginner";

export interface LanguageEntry {
  id: string;
  language: string;
  level: LanguageLevel;
}

export interface CertificateEntry {
  id: string;
  name: string;
  issuer: string;
  date: string; // MM/YYYY
  credentialId: string;
  url: string;
}

export interface HobbyEntry {
  id: string;
  name: string;
}

export interface CvData {
  personalInfo: PersonalInfo;
  summary: string;
  workExperience: WorkEntry[];
  education: EducationEntry[];
  skills: SkillEntry[];
  languages: LanguageEntry[];
  certificates: CertificateEntry[];
  hobbies: HobbyEntry[];
  references: string; // Default: "Referenties beschikbaar op aanvraag."
}

export type TemplateId = "antwerpen" | "gent" | "brussel" | "leuven";

export interface CvTemplate {
  id: TemplateId;
  name: string;
  description: string;
  previewColor: string;
  tags: string[];
}

export const CV_TEMPLATES: CvTemplate[] = [
  {
    id: "antwerpen",
    name: "Antwerpen",
    description:
      "Modern Belgisch – sidebar met donker marine panel en gouden accenten",
    previewColor: "#0a1628",
    tags: ["Modern", "Sidebar", "Tweekolomsig"],
  },
  {
    id: "gent",
    name: "Gent",
    description:
      "Editoriaal / Magazine – grote typografie, aardse tinten, veel witruimte",
    previewColor: "#c47b5a",
    tags: ["Editoriaal", "Minimalistisch", "Creatief"],
  },
  {
    id: "brussel",
    name: "Brussel",
    description:
      "Corporate / Klassiek – verfijnde typografie, marineblauwe accenten",
    previewColor: "#1e3a5f",
    tags: ["Klassiek", "Corporate", "Professioneel"],
  },
  {
    id: "leuven",
    name: "Leuven",
    description:
      "Creatief / Bold – asymmetrisch grid, dark mode, neon accenten",
    previewColor: "#1a1a2e",
    tags: ["Creatief", "Bold", "Dark Mode"],
  },
];

export function createEmptyCvData(): CvData {
  return {
    personalInfo: {
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      placeOfBirth: "",
      nationality: "",
      address: "",
      postalCode: "",
      city: "",
      phone: "",
      email: "",
      linkedin: "",
      website: "",
      driverLicense: "",
      photo: "",
      showPhoto: false,
    },
    summary: "",
    workExperience: [],
    education: [],
    skills: [],
    languages: [],
    certificates: [],
    hobbies: [],
    references: "Referenties beschikbaar op aanvraag.",
  };
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}
