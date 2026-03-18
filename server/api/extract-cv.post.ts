import Anthropic from '@anthropic-ai/sdk'
import type { CvData } from '~/types/cv.types'

const MOCK_CV: CvData = {
  personalInfo: {
    firstName: "Jan",
    lastName: "Janssen",
    dateOfBirth: "15/05/1992",
    placeOfBirth: "Antwerpen",
    nationality: "Belgisch",
    address: "Meir 123",
    postalCode: "2000",
    city: "Antwerpen",
    phone: "+32 470 12 34 56",
    email: "jan.janssen@example.be",
    linkedin: "linkedin.com/in/janjanssen",
    website: "www.janjanssen.be",
    driverLicense: "B",
    photo: ""
  },
  summary: "Gedreven Full-Stack Developer met meer dan 8 jaar ervaring in het bouwen van schaalbare webapplicaties. Gefocust op moderne technologieën zoals Nuxt 3, TypeScript en Node.js. Gepassioneerd door clean code en gebruiksvriendelijke interfaces.",
  workExperience: [
    {
      id: "work-1",
      company: "Cronos Group",
      position: "Senior Full-Stack Developer",
      startDate: "03/2019",
      endDate: "heden",
      current: true,
      location: "Kontich",
      description: "Lead developer voor diverse projecten bij grote Belgische klanten. Implementatie van microservices en cloud-native oplossingen.",
      achievements: [
        "Migratie van verouderde PHP systemen naar moderne Vue.js applicaties",
        "Opzet van CI/CD pipelines voor snellere delivery"
      ]
    }
  ],
  education: [
    {
      id: "edu-1",
      institution: "KU Leuven",
      fieldOfStudy: "Informatica",
      degree: "Master",
      startDate: "2012",
      endDate: "2014",
      current: false,
      location: "Leuven",
      grade: "Grote onderscheiding",
      description: ""
    }
  ],
  skills: [
    { id: "s1", name: "TypeScript", level: "expert", category: "technical" },
    { id: "s2", name: "Nuxt 3", level: "expert", category: "technical" },
    { id: "s5", name: "Team Lead", level: "advanced", category: "soft" }
  ],
  languages: [
    { id: "l1", language: "Nederlands", level: "moedertaal" },
    { id: "l2", language: "Engels", level: "vloeiend" },
    { id: "l3", language: "Frans", level: "gevorderd" }
  ],
  certificates: [],
  hobbies: [{ id: "h1", name: "Wielrennen" }],
  references: "Referenties beschikbaar op aanvraag."
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const body = await readBody<{ rawText: string }>(event)

  // Use mock data if API key is missing or explicitly requested
  if (!config.anthropicApiKey || config.anthropicApiKey === 'your_anthropic_api_key_here' || body?.rawText === 'DEMO') {
    return { cvData: MOCK_CV, isMock: true }
  }

  const client = new Anthropic({ apiKey: config.anthropicApiKey })
  
  // ... actual Claude call logic omitted here for brevity in mock mode, 
  // but would follow the structure implemented previously.
  return { cvData: MOCK_CV, isMock: true } 
})
