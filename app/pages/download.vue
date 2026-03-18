<template>
  <div class="min-h-screen py-16">
    <div class="max-w-2xl mx-auto px-4 sm:px-6">
      <div class="text-center mb-10">
        <span
          class="inline-block px-4 py-1.5 bg-green-50 dark:bg-green-950 text-green-600 dark:text-green-400 text-sm font-semibold rounded-full mb-4"
          >Stap 5 van 5</span
        >
        <h1
          class="font-space text-4xl font-bold text-slate-900 dark:text-white mb-3"
        >
          Download uw CV
        </h1>
        <p class="text-slate-500 dark:text-slate-400">
          Uw cv is klaar — kies uw downloadformaat
        </p>
      </div>

      <!-- CV summary card -->
      <div class="editor-card mb-8 text-center">
        <div
          class="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-white font-bold text-2xl font-space mx-auto mb-4 shadow-lg shadow-brand-500/30"
        >
          {{ initials }}
        </div>
        <h2
          class="font-space text-xl font-bold text-slate-800 dark:text-white mb-1"
        >
          {{ cvStore.fullName || "Uw CV" }}
        </h2>
        <p class="text-slate-500 dark:text-slate-400 text-sm mb-3">
          {{ cvStore.cvData.personalInfo.email }}
        </p>
        <div class="flex items-center justify-center gap-2">
          <span
            class="px-3 py-1 bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 text-sm rounded-full"
            >Template: {{ templateName }}</span
          >
          <span
            class="px-3 py-1 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-sm rounded-full"
            >{{ cvStore.completionPercentage }}% volledig</span
          >
        </div>
      </div>

      <!-- Download options -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <!-- PDF -->
        <button
          id="btn-download-pdf"
          class="group relative overflow-hidden p-6 rounded-2xl text-left border-2 transition-all duration-300"
          :class="
            isGeneratingPdf
              ? 'border-brand-500 bg-brand-50 dark:bg-brand-950'
              : 'border-slate-200 dark:border-slate-700 hover:border-brand-400 dark:hover:border-brand-600 bg-white dark:bg-slate-900 hover:shadow-xl hover:shadow-brand-500/10'
          "
          :disabled="isGeneratingPdf"
          @click="downloadPdf"
        >
          <div
            class="absolute inset-0 bg-gradient-to-br from-brand-500/5 to-brand-600/10 opacity-0 group-hover:opacity-100 transition-opacity"
          />
          <div class="relative">
            <div
              class="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-950 flex items-center justify-center mb-4"
            >
              <svg
                class="w-6 h-6 text-red-600"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                />
                <path
                  d="M8 11a.5.5 0 01.5.5v1h1a.5.5 0 010 1h-1v1a.5.5 0 01-1 0v-1h-1a.5.5 0 010-1h1v-1A.5.5 0 018 11z"
                />
              </svg>
            </div>
            <h3
              class="font-space font-bold text-slate-800 dark:text-white text-lg mb-1"
            >
              Downloaden als PDF
            </h3>
            <p class="text-sm text-slate-500 dark:text-slate-400">
              Aanbevolen voor sollicitaties per e-mail
            </p>
            <div
              v-if="isGeneratingPdf"
              class="mt-3 flex items-center gap-2 text-brand-600 text-sm font-medium"
            >
              <span
                class="w-4 h-4 border-2 border-brand-600 border-t-transparent rounded-full animate-spin"
              />
              Wordt voorbereid...
            </div>
          </div>
        </button>

        <!-- DOCX -->
        <button
          id="btn-download-docx"
          class="group relative overflow-hidden p-6 rounded-2xl text-left border-2 transition-all duration-300"
          :class="
            docxExport.isGenerating.value
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-950'
              : 'border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-600 bg-white dark:bg-slate-900 hover:shadow-xl hover:shadow-blue-500/10'
          "
          :disabled="docxExport.isGenerating.value"
          @click="downloadDocx"
        >
          <div
            class="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity"
          />
          <div class="relative">
            <div
              class="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950 flex items-center justify-center mb-4"
            >
              <svg
                class="w-6 h-6 text-blue-600"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                />
              </svg>
            </div>
            <h3
              class="font-space font-bold text-slate-800 dark:text-white text-lg mb-1"
            >
              Downloaden als Word
            </h3>
            <p class="text-sm text-slate-500 dark:text-slate-400">
              Ideaal om verder te bewerken in Word
            </p>
            <div
              v-if="docxExport.isGenerating.value"
              class="mt-3 flex items-center gap-2 text-blue-600 text-sm font-medium"
            >
              <span
                class="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"
              />
              Wordt gegenereerd...
            </div>
          </div>
        </button>

        <!-- CSV -->
        <button
          id="btn-download-csv"
          class="group relative overflow-hidden p-6 rounded-2xl text-left border-2 transition-all duration-300"
          :class="
            isGeneratingCsv
              ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950'
              : 'border-slate-200 dark:border-slate-700 hover:border-emerald-400 dark:hover:border-emerald-600 bg-white dark:bg-slate-900 hover:shadow-xl hover:shadow-emerald-500/10'
          "
          :disabled="isGeneratingCsv"
          @click="downloadCsv"
        >
          <div
            class="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-emerald-600/10 opacity-0 group-hover:opacity-100 transition-opacity"
          />
          <div class="relative">
            <div
              class="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center mb-4"
            >
              <svg
                class="w-6 h-6 text-emerald-600"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                />
              </svg>
            </div>
            <h3
              class="font-space font-bold text-slate-800 dark:text-white text-lg mb-1"
            >
              Downloaden als CSV
            </h3>
            <p class="text-sm text-slate-500 dark:text-slate-400">
              Simpel opslaan en later terug uploaden
            </p>
            <div
              v-if="isGeneratingCsv"
              class="mt-3 flex items-center gap-2 text-emerald-600 text-sm font-medium"
            >
              <span
                class="w-4 h-4 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin"
              />
              Wordt voorbereid...
            </div>
          </div>
        </button>
      </div>

      <!-- Actions -->
      <div class="flex flex-col sm:flex-row gap-3 justify-center">
        <NuxtLink to="/preview" class="btn-secondary text-sm justify-center">
          ← Terug naar voorbeeld
        </NuxtLink>
        <NuxtLink to="/editor" class="btn-ghost text-sm justify-center">
          CV bewerken
        </NuxtLink>
        <button
          id="btn-start-over"
          class="btn-ghost text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 justify-center"
          @click="startOver"
        >
          Opnieuw beginnen
        </button>
      </div>

      <!-- Success message -->
      <div
        v-if="downloadSuccess"
        class="mt-6 p-4 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-xl text-center"
      >
        <p class="text-green-700 dark:text-green-400 font-medium">
          🎉 Download gestart! Succes met uw sollicitatie!
        </p>
      </div>

      <!-- Hidden render target for PDF export -->
      <div style="position: fixed; left: -10000px; top: 0">
        <div ref="pdfTarget" style="width: 210mm; height: 297mm">
          <CvPreviewPanel
            class="pdf-export-panel"
            :template="cvStore.selectedTemplate"
            :print-mode="true"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCvStore } from "~/stores/cvStore";
import { CV_TEMPLATES } from "~/types/cv.types";
import { useCsvCvData } from "~/composables/useCsvCvData";
import CvPreviewPanel from "~/components/cv/CvPreviewPanel.vue";

useHead({ title: "CV Downloaden — CVMaker" });

const cvStore = useCvStore();
const router = useRouter();
const { exportPdf, isGenerating: isGeneratingPdf } = usePdfExport();
const docxExport = useDocxExport();
const { exportCvToCsv } = useCsvCvData();

const downloadSuccess = ref(false);
const isGeneratingCsv = ref(false);
const pdfTarget = ref<HTMLElement | null>(null);

const initials = computed(() => {
  const f = cvStore.cvData.personalInfo.firstName?.[0] ?? "";
  const l = cvStore.cvData.personalInfo.lastName?.[0] ?? "";
  return (f + l).toUpperCase() || "CV";
});

const templateName = computed(
  () => CV_TEMPLATES.find((t) => t.id === cvStore.selectedTemplate)?.name ?? "",
);

async function downloadPdf() {
  if (!pdfTarget.value) return;
  const fileName = `CV-${(cvStore.fullName || "cv").replace(/\s+/g, "-")}.pdf`;
  await exportPdf({ element: pdfTarget.value, fileName });
  downloadSuccess.value = true;
}

async function downloadDocx() {
  await docxExport.exportDocx(cvStore.cvData);
  downloadSuccess.value = true;
}

async function downloadCsv() {
  isGeneratingCsv.value = true;
  try {
    const csv = exportCvToCsv(cvStore.cvData, cvStore.selectedTemplate);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `CV-${(cvStore.fullName || "cv").replace(/\s+/g, "-")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    downloadSuccess.value = true;
  } finally {
    isGeneratingCsv.value = false;
  }
}

function startOver() {
  if (
    confirm(
      "Weet u zeker dat u opnieuw wil beginnen? Al uw gegevens worden gewist.",
    )
  ) {
    cvStore.resetCv();
    router.push("/");
  }
}
</script>
