/**
 * usePdfExport – Generates a PDF from a DOM element using jsPDF (no print dialog)
 */
export function usePdfExport() {
  const isGenerating = ref(false);

  async function exportPdf(options: {
    element: HTMLElement;
    fileName: string;
  }) {
    isGenerating.value = true;
    try {
      if (!options.element) return;
      if (typeof window === "undefined") return;

      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);

      if (document.fonts?.ready) {
        await document.fonts.ready;
      }

      const canvas = await html2canvas(options.element, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({ orientation: "p", unit: "mm", format: "a4" });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const ratio = Math.max(
        pdfWidth / canvas.width,
        pdfHeight / canvas.height,
      );
      const imgWidth = canvas.width * ratio;
      const imgHeight = canvas.height * ratio;
      const x = (pdfWidth - imgWidth) / 2;
      const y = (pdfHeight - imgHeight) / 2;

      pdf.addImage(imgData, "PNG", x, y, imgWidth, imgHeight);
      pdf.save(options.fileName);
    } finally {
      isGenerating.value = false;
    }
  }

  return {
    exportPdf,
    isGenerating: readonly(isGenerating),
  };
}
