import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  Table,
  TableRow,
  TableCell,
  WidthType,
  ShadingType,
} from 'docx'
import type { CvData } from '~/types/cv.types'

export function useDocxExport() {
  const isGenerating = ref(false)

  function makeSectionHeading(text: string): Paragraph {
    return new Paragraph({
      text: text.toUpperCase(),
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 300, after: 100 },
      border: {
        bottom: { style: BorderStyle.SINGLE, size: 6, color: '2e3fed', space: 4 },
      },
    })
  }

  async function exportDocx(cvData: CvData) {
    isGenerating.value = true
    try {
      const { personalInfo, summary, workExperience, education, skills, languages, certificates, hobbies, references } = cvData
      const fullName = `${personalInfo.firstName} ${personalInfo.lastName}`.trim()

      const sections: Paragraph[] = []

      // Header
      sections.push(
        new Paragraph({
          children: [new TextRun({ text: fullName, bold: true, size: 56, color: '2e3fed' })],
          alignment: AlignmentType.LEFT,
          spacing: { after: 60 },
        }),
        new Paragraph({
          children: [
            new TextRun({ text: [personalInfo.email, personalInfo.phone, personalInfo.city].filter(Boolean).join('  |  '), size: 20, color: '666666' }),
          ],
          spacing: { after: 60 },
        }),
        ...(personalInfo.linkedin
          ? [new Paragraph({ children: [new TextRun({ text: personalInfo.linkedin, size: 20, color: '2e3fed' })], spacing: { after: 200 } })]
          : []),
      )

      // Summary
      if (summary) {
        sections.push(
          makeSectionHeading('Professionele Samenvatting'),
          new Paragraph({ text: summary, spacing: { after: 200 } }),
        )
      }

      // Work Experience
      if (workExperience.length > 0) {
        sections.push(makeSectionHeading('Werkervaring'))
        for (const job of workExperience) {
          const period = job.current ? `${job.startDate} – heden` : `${job.startDate} – ${job.endDate}`
          sections.push(
            new Paragraph({
              children: [
                new TextRun({ text: job.position, bold: true, size: 24 }),
                new TextRun({ text: `  –  ${job.company}`, size: 24, color: '555555' }),
              ],
              spacing: { before: 160, after: 40 },
            }),
            new Paragraph({
              children: [new TextRun({ text: `${period}${job.location ? '  |  ' + job.location : ''}`, size: 18, color: '888888', italics: true })],
              spacing: { after: 80 },
            }),
            ...(job.description ? [new Paragraph({ text: job.description, spacing: { after: 80 } })] : []),
            ...job.achievements.map(
              (a) => new Paragraph({ text: `• ${a}`, spacing: { after: 40 } }),
            ),
          )
        }
      }

      // Education
      if (education.length > 0) {
        sections.push(makeSectionHeading('Opleiding'))
        for (const edu of education) {
          const period = edu.current ? `${edu.startDate} – heden` : `${edu.startDate} – ${edu.endDate}`
          sections.push(
            new Paragraph({
              children: [new TextRun({ text: `${edu.degree} ${edu.fieldOfStudy}`, bold: true, size: 24 })],
              spacing: { before: 160, after: 40 },
            }),
            new Paragraph({
              children: [new TextRun({ text: `${edu.institution}  |  ${period}`, size: 18, color: '888888', italics: true })],
              spacing: { after: 100 },
            }),
          )
        }
      }

      // Skills
      if (skills.length > 0) {
        sections.push(
          makeSectionHeading('Vaardigheden'),
          new Paragraph({
            children: skills.map((s, i) => new TextRun({ text: (i > 0 ? '  •  ' : '') + s.name, size: 20 })),
            spacing: { after: 200 },
          }),
        )
      }

      // Languages
      if (languages.length > 0) {
        sections.push(makeSectionHeading('Talen'))
        for (const lang of languages) {
          sections.push(
            new Paragraph({
              children: [
                new TextRun({ text: `${lang.language}: `, bold: true, size: 20 }),
                new TextRun({ text: lang.level, size: 20 }),
              ],
              spacing: { after: 80 },
            }),
          )
        }
      }

      // Certificates
      if (certificates.length > 0) {
        sections.push(makeSectionHeading('Certificaten & Cursussen'))
        for (const cert of certificates) {
          sections.push(
            new Paragraph({
              children: [
                new TextRun({ text: cert.name, bold: true, size: 20 }),
                new TextRun({ text: `  –  ${cert.issuer}${cert.date ? '  (' + cert.date + ')' : ''}`, size: 20, color: '666666' }),
              ],
              spacing: { after: 80 },
            }),
          )
        }
      }

      // Hobbies
      if (hobbies.length > 0) {
        sections.push(
          makeSectionHeading('Interesses'),
          new Paragraph({
            children: hobbies.map((h, i) => new TextRun({ text: (i > 0 ? '  •  ' : '') + h.name, size: 20 })),
            spacing: { after: 200 },
          }),
        )
      }

      // References
      sections.push(
        makeSectionHeading('Referenties'),
        new Paragraph({ children: [new TextRun({ text: references, italics: true, color: '666666', size: 18 })], spacing: { after: 200 } }),
      )

      const doc = new Document({
        creator: 'CV Maker',
        title: `CV – ${fullName}`,
        description: 'Gegenereerd door CV Maker',
        styles: {
          default: {
            document: {
              run: { font: 'Calibri', size: 22 },
            },
          },
        },
        sections: [
          {
            properties: {
              page: {
                margin: { top: 900, right: 900, bottom: 900, left: 900 },
              },
            },
            children: sections,
          },
        ],
      })

      const blob = await Packer.toBlob(doc)
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `CV-${fullName.replace(/\s+/g, '-')}.docx`
      a.click()
      URL.revokeObjectURL(url)
    } finally {
      isGenerating.value = false
    }
  }

  return {
    exportDocx,
    isGenerating: readonly(isGenerating),
  }
}
