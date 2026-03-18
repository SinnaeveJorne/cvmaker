import type { CvData } from '~/types/cv.types'
import { generateId } from '~/types/cv.types'

/**
 * useCvExtractor – Calls the server API route which calls Claude to extract structured CV data
 */
export function useCvExtractor() {
  const isExtracting = ref(false)
  const error = ref<string | null>(null)

  async function extractCvData(rawText: string): Promise<CvData> {
    isExtracting.value = true
    error.value = null

    try {
      const response = await $fetch<{ cvData: CvData }>('/api/extract-cv', {
        method: 'POST',
        body: { rawText },
      })

      // Ensure all entries have IDs
      const cvData = response.cvData
      cvData.workExperience = cvData.workExperience.map((e) => ({ ...e, id: e.id || generateId() }))
      cvData.education = cvData.education.map((e) => ({ ...e, id: e.id || generateId() }))
      cvData.skills = cvData.skills.map((e) => ({ ...e, id: e.id || generateId() }))
      cvData.languages = cvData.languages.map((e) => ({ ...e, id: e.id || generateId() }))
      cvData.certificates = cvData.certificates.map((e) => ({ ...e, id: e.id || generateId() }))
      cvData.hobbies = cvData.hobbies.map((e) => ({ ...e, id: e.id || generateId() }))

      return cvData
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Extractie mislukt'
      error.value = message
      throw err
    } finally {
      isExtracting.value = false
    }
  }

  return {
    extractCvData,
    isExtracting: readonly(isExtracting),
    error: readonly(error),
  }
}
