import { defineStore } from 'pinia'
import type { CvData, TemplateId, WorkEntry, EducationEntry, SkillEntry, LanguageEntry, CertificateEntry, HobbyEntry } from '~/types/cv.types'
import { createEmptyCvData, generateId } from '~/types/cv.types'

export const useCvStore = defineStore('cv', () => {
  // State
  const cvData = ref<CvData>(createEmptyCvData())
  const selectedTemplate = ref<TemplateId>('antwerpen')
  const rawExtractedText = ref('')
  const isExtracting = ref(false)
  const extractionError = ref<string | null>(null)
  const hasUploadedFile = ref(false)
  const uploadedFileName = ref('')

  // Getters
  const fullName = computed(() =>
    `${cvData.value.personalInfo.firstName} ${cvData.value.personalInfo.lastName}`.trim()
  )

  const hasData = computed(() =>
    cvData.value.personalInfo.firstName !== '' ||
    cvData.value.personalInfo.email !== '' ||
    cvData.value.workExperience.length > 0
  )

  const completionPercentage = computed((): number => {
    let filled = 0
    const total = 8
    const d = cvData.value
    if (d.personalInfo.firstName && d.personalInfo.lastName) filled++
    if (d.personalInfo.email) filled++
    if (d.summary) filled++
    if (d.workExperience.length > 0) filled++
    if (d.education.length > 0) filled++
    if (d.skills.length > 0) filled++
    if (d.languages.length > 0) filled++
    if (d.personalInfo.phone || d.personalInfo.address) filled++
    return Math.round((filled / total) * 100)
  })

  // Actions
  function setCvData(data: Partial<CvData>) {
    cvData.value = { ...cvData.value, ...data }
    persist()
  }

  function setTemplate(templateId: TemplateId) {
    selectedTemplate.value = templateId
    persist()
  }

  function setRawText(text: string) {
    rawExtractedText.value = text
  }

  function setExtracting(value: boolean) {
    isExtracting.value = value
  }

  function setExtractionError(error: string | null) {
    extractionError.value = error
  }

  function setUploadedFile(fileName: string) {
    hasUploadedFile.value = true
    uploadedFileName.value = fileName
  }

  function updatePersonalInfo(info: Partial<CvData['personalInfo']>) {
    cvData.value.personalInfo = { ...cvData.value.personalInfo, ...info }
    persist()
  }

  function updateSummary(summary: string) {
    cvData.value.summary = summary
    persist()
  }

  // Work Experience
  function addWorkEntry() {
    cvData.value.workExperience.push({
      id: generateId(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      location: '',
      description: '',
      achievements: [],
    } satisfies WorkEntry)
    persist()
  }

  function updateWorkEntry(id: string, data: Partial<WorkEntry>) {
    const idx = cvData.value.workExperience.findIndex((e) => e.id === id)
    if (idx !== -1) {
      cvData.value.workExperience[idx] = { ...cvData.value.workExperience[idx], ...data }
      persist()
    }
  }

  function removeWorkEntry(id: string) {
    cvData.value.workExperience = cvData.value.workExperience.filter((e) => e.id !== id)
    persist()
  }

  // Education
  function addEducationEntry() {
    cvData.value.education.push({
      id: generateId(),
      institution: '',
      fieldOfStudy: '',
      degree: '',
      startDate: '',
      endDate: '',
      current: false,
      location: '',
      grade: '',
      description: '',
    } satisfies EducationEntry)
    persist()
  }

  function updateEducationEntry(id: string, data: Partial<EducationEntry>) {
    const idx = cvData.value.education.findIndex((e) => e.id === id)
    if (idx !== -1) {
      cvData.value.education[idx] = { ...cvData.value.education[idx], ...data }
      persist()
    }
  }

  function removeEducationEntry(id: string) {
    cvData.value.education = cvData.value.education.filter((e) => e.id !== id)
    persist()
  }

  // Skills
  function addSkillEntry() {
    cvData.value.skills.push({
      id: generateId(),
      name: '',
      level: 'intermediate',
      category: 'technical',
    } satisfies SkillEntry)
    persist()
  }

  function updateSkillEntry(id: string, data: Partial<SkillEntry>) {
    const idx = cvData.value.skills.findIndex((s) => s.id === id)
    if (idx !== -1) {
      cvData.value.skills[idx] = { ...cvData.value.skills[idx], ...data }
      persist()
    }
  }

  function removeSkillEntry(id: string) {
    cvData.value.skills = cvData.value.skills.filter((s) => s.id !== id)
    persist()
  }

  // Languages
  function addLanguageEntry() {
    cvData.value.languages.push({
      id: generateId(),
      language: '',
      level: 'vloeiend',
    } satisfies LanguageEntry)
    persist()
  }

  function updateLanguageEntry(id: string, data: Partial<LanguageEntry>) {
    const idx = cvData.value.languages.findIndex((l) => l.id === id)
    if (idx !== -1) {
      cvData.value.languages[idx] = { ...cvData.value.languages[idx], ...data }
      persist()
    }
  }

  function removeLanguageEntry(id: string) {
    cvData.value.languages = cvData.value.languages.filter((l) => l.id !== id)
    persist()
  }

  // Certificates
  function addCertificateEntry() {
    cvData.value.certificates.push({
      id: generateId(),
      name: '',
      issuer: '',
      date: '',
      credentialId: '',
      url: '',
    } satisfies CertificateEntry)
    persist()
  }

  function updateCertificateEntry(id: string, data: Partial<CertificateEntry>) {
    const idx = cvData.value.certificates.findIndex((c) => c.id === id)
    if (idx !== -1) {
      cvData.value.certificates[idx] = { ...cvData.value.certificates[idx], ...data }
      persist()
    }
  }

  function removeCertificateEntry(id: string) {
    cvData.value.certificates = cvData.value.certificates.filter((c) => c.id !== id)
    persist()
  }

  // Hobbies
  function addHobbyEntry() {
    cvData.value.hobbies.push({ id: generateId(), name: '' } satisfies HobbyEntry)
    persist()
  }

  function updateHobbyEntry(id: string, data: Partial<HobbyEntry>) {
    const idx = cvData.value.hobbies.findIndex((h) => h.id === id)
    if (idx !== -1) {
      cvData.value.hobbies[idx] = { ...cvData.value.hobbies[idx], ...data }
      persist()
    }
  }

  function removeHobbyEntry(id: string) {
    cvData.value.hobbies = cvData.value.hobbies.filter((h) => h.id !== id)
    persist()
  }

  function resetCv() {
    cvData.value = createEmptyCvData()
    rawExtractedText.value = ''
    hasUploadedFile.value = false
    uploadedFileName.value = ''
    extractionError.value = null
    if (typeof localStorage !== 'undefined') localStorage.removeItem('cv-store')
  }

  // Persistence helpers
  function persist() {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('cv-store', JSON.stringify({
        cvData: cvData.value,
        selectedTemplate: selectedTemplate.value,
      }))
    }
  }

  function hydrate() {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem('cv-store')
      if (saved) {
        try {
          const parsed = JSON.parse(saved)
          if (parsed.cvData) cvData.value = parsed.cvData
          if (parsed.selectedTemplate) selectedTemplate.value = parsed.selectedTemplate
        } catch (_) {}
      }
    }
  }

  // Hydrate on store creation (client-side)
  if (typeof window !== 'undefined') {
    hydrate()
  }

  return {
    // State
    cvData, selectedTemplate, rawExtractedText, isExtracting, extractionError, hasUploadedFile, uploadedFileName,
    // Getters
    fullName, hasData, completionPercentage,
    // Actions
    setCvData, setTemplate, setRawText, setExtracting, setExtractionError, setUploadedFile,
    updatePersonalInfo, updateSummary,
    addWorkEntry, updateWorkEntry, removeWorkEntry,
    addEducationEntry, updateEducationEntry, removeEducationEntry,
    addSkillEntry, updateSkillEntry, removeSkillEntry,
    addLanguageEntry, updateLanguageEntry, removeLanguageEntry,
    addCertificateEntry, updateCertificateEntry, removeCertificateEntry,
    addHobbyEntry, updateHobbyEntry, removeHobbyEntry,
    resetCv,
  }
})
