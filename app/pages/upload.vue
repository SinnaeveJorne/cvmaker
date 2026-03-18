<template>
  <div class="min-h-screen py-16">
    <div class="max-w-3xl mx-auto px-4 sm:px-6">
      <!-- Header -->
      <div class="text-center mb-10 animate-slide-up">
        <span
          class="inline-block px-4 py-1.5 bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 text-sm font-semibold rounded-full mb-4"
          >Stap 1 van 5</span
        >
        <h1
          class="font-space text-4xl font-bold text-slate-900 dark:text-white mb-3"
        >
          Upload uw CV
        </h1>
        <p class="text-slate-600 dark:text-slate-400 text-lg">
          We lezen uw bestaand CV in en gaan daarna meteen naar de editor
        </p>
      </div>

      <!-- Upload area -->
      <div v-if="!file" class="animate-fade-in">
        <UploadFileDropzone @file-selected="onFileSelected" />
      </div>

      <!-- File selected – show file info + progress -->
      <div v-else class="editor-card animate-slide-up">
        <!-- File info -->
        <div class="flex items-center gap-4 mb-6">
          <div
            class="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            :class="
              fileExtension === 'pdf'
                ? 'bg-red-100 dark:bg-red-950'
                : 'bg-blue-100 dark:bg-blue-950'
            "
          >
            <svg
              class="w-6 h-6"
              :class="
                fileExtension === 'pdf' ? 'text-red-600' : 'text-blue-600'
              "
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
              />
            </svg>
          </div>
          <div class="flex-1 min-w-0">
            <p class="font-semibold text-slate-800 dark:text-white truncate">
              {{ file?.name }}
            </p>
            <p class="text-sm text-slate-500">{{ fileSize }}</p>
          </div>
          <button
            v-if="!isProcessing"
            class="btn-ghost text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 p-2"
            @click="resetFile"
          >
            <svg
              class="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <!-- Step 1: Reading file -->
        <div class="mb-4">
          <div class="flex items-center justify-between mb-2">
            <div
              class="flex items-center gap-2 text-sm font-medium"
              :class="
                isProcessing || parseProgress > 0
                  ? 'text-brand-600 dark:text-brand-400'
                  : 'text-slate-400'
              "
            >
              <span
                class="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                :class="
                  parseProgress === 100
                    ? 'bg-green-500 text-white'
                    : 'bg-brand-100 dark:bg-brand-900 text-brand-600'
                "
              >
                {{ parseProgress === 100 ? "✓" : "1" }}
              </span>
              Bestand lezen
            </div>
            <span class="text-xs text-slate-400">{{ parseProgress }}%</span>
          </div>
          <div class="progress-bar">
            <div
              class="progress-bar-fill"
              :style="{ width: parseProgress + '%' }"
            />
          </div>
        </div>

        <!-- Error state -->
        <div
          v-if="errorMessage"
          class="p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm mb-4"
        >
          <p class="font-semibold mb-1">Er is een fout opgetreden:</p>
          <p>{{ errorMessage }}</p>
        </div>
      </div>

      <!-- Tips -->
      <div class="mt-8 grid sm:grid-cols-3 gap-4 text-center animate-fade-in">
        <div
          v-for="tip in tips"
          :key="tip.title"
          class="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800"
        >
          <div class="text-2xl mb-2">{{ tip.icon }}</div>
          <p
            class="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1"
          >
            {{ tip.title }}
          </p>
          <p class="text-xs text-slate-500 dark:text-slate-500">
            {{ tip.desc }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCvStore } from "~/stores/cvStore";

useHead({ title: "CV Uploaden — CVMaker" });

const cvStore = useCvStore();
const router = useRouter();
const {
  parseFile,
  isProcessing,
  error: parseError,
  progress: parseProgress,
} = useFileParser();
const { parseCvText } = useLocalCvParser();
const { parseCsvToCv } = useCsvCvData();

const file = ref<File | null>(null);

const fileExtension = computed(
  () => file.value?.name.split(".").pop()?.toLowerCase() ?? "",
);
const fileSize = computed(() => {
  if (!file.value) return "";
  const kb = file.value.size / 1024;
  return kb > 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb.toFixed(0)} KB`;
});

const errorMessage = computed(() => parseError.value ?? null);

async function onFileSelected(selectedFile: File) {
  file.value = selectedFile;
  cvStore.setUploadedFile(selectedFile.name);
  const extension = selectedFile.name.split(".").pop()?.toLowerCase();
  try {
    if (extension === "csv") {
      const csvText = await selectedFile.text();
      const parsed = parseCsvToCv(csvText);
      cvStore.setCvData(parsed.cvData);
      if (parsed.selectedTemplate) cvStore.setTemplate(parsed.selectedTemplate);
      await router.push("/editor");
      return;
    }

    const rawText = await parseFile(selectedFile);
    cvStore.setRawText(rawText);
    const parsed = parseCvText(rawText);
    cvStore.setCvData(parsed);
    await router.push("/editor");
  } catch (_) {
    // Error shown via errorMessage
  }
}

function resetFile() {
  file.value = null;
}

const tips = [
  {
    icon: "📄",
    title: "Tekstgebaseerde PDF",
    desc: "Scan-PDF's werken minder goed. Gebruik bij voorkeur een origineel PDF-bestand.",
  },
  {
    icon: "🔒",
    title: "Uw data is veilig",
    desc: "We verwerken uw bestand lokaal in de browser.",
  },
  {
    icon: "✏️",
    title: "Alles aanpasbaar",
    desc: "Na het inlezen kunt u alles aanpassen in de editor.",
  },
];
</script>
