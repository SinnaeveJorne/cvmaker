/**
 * useFileParser – Reads .pdf and .docx files in browser and returns raw text
 */
export function useFileParser() {
  const isProcessing = ref(false)
  const error = ref<string | null>(null)
  const progress = ref(0)

  async function parseFile(file: File): Promise<string> {
    isProcessing.value = true
    error.value = null
    progress.value = 0

    try {
      const extension = file.name.split('.').pop()?.toLowerCase()

      if (extension === 'docx') {
        return await parseDocx(file)
      } else if (extension === 'pdf') {
        return await parsePdf(file)
      } else {
        throw new Error('Ongeldig bestandstype. Gebruik .pdf of .docx')
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Onbekende fout bij het lezen van het bestand'
      error.value = message
      throw err
    } finally {
      isProcessing.value = false
      progress.value = 100
    }
  }

  async function parseDocx(file: File): Promise<string> {
    progress.value = 30
    const mammoth = await import('mammoth')
    const arrayBuffer = await file.arrayBuffer()
    progress.value = 60
    const result = await mammoth.extractRawText({ arrayBuffer })
    progress.value = 90
    return result.value
  }

  async function parsePdf(file: File): Promise<string> {
    progress.value = 20
    const pdfjs = await import('pdfjs-dist')
    
    // Use CDN worker to avoid bundling issues
    pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`

    const arrayBuffer = await file.arrayBuffer()
    progress.value = 40

    const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise
    progress.value = 60

    const textParts: string[] = []
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i)
      const content = await page.getTextContent()
      const pageText = content.items
        .map((item: any) => ('str' in item ? item.str : ''))
        .join(' ')
      textParts.push(pageText)
      progress.value = 60 + Math.round((i / pdf.numPages) * 30)
    }

    return textParts.join('\n\n')
  }

  return {
    parseFile,
    isProcessing: readonly(isProcessing),
    error: readonly(error),
    progress: readonly(progress),
  }
}
