<template>
  <div class="min-h-screen py-10 bg-slate-100 dark:bg-slate-900">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div
        v-if="!printMode"
        class="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <span
            class="inline-block px-3 py-1 bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 text-xs font-semibold rounded-full mb-2"
            >Stap 4 van 5</span
          >
          <h1
            class="font-space text-3xl font-bold text-slate-900 dark:text-white"
          >
            Voorbeeld
          </h1>
        </div>
        <div class="flex items-center gap-3">
          <NuxtLink to="/templates" class="btn-secondary text-sm"
            >← Template</NuxtLink
          >
          <NuxtLink
            to="/download"
            id="btn-go-to-download"
            class="btn-primary text-sm"
            >Downloaden →</NuxtLink
          >
        </div>
      </div>

      <!-- Template switcher -->
      <div v-if="!printMode" class="flex gap-2 mb-6 flex-wrap">
        <button
          v-for="t in CV_TEMPLATES"
          :key="t.id"
          :id="`preview-switch-${t.id}`"
          class="px-3 py-1.5 rounded-xl text-sm font-medium transition-all duration-200"
          :class="
            cvStore.selectedTemplate === t.id
              ? 'bg-brand-600 text-white shadow-lg'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-brand-400'
          "
          @click="cvStore.setTemplate(t.id)"
        >
          {{ t.name }}
        </button>
      </div>

      <!-- CV Preview -->
      <div
        ref="previewContainer"
        class="bg-white shadow-2xl rounded-2xl overflow-hidden mx-auto"
        style="max-width: 794px"
      >
        <CvPreviewPanel
          :template="activeTemplate"
          :scale="printMode ? undefined : 1"
          :print-mode="printMode"
        />
      </div>

      <!-- Bottom navigation -->
      <div v-if="!printMode" class="flex justify-between mt-8">
        <NuxtLink to="/templates" class="btn-secondary"
          >← Kies ander sjabloon</NuxtLink
        >
        <NuxtLink
          to="/download"
          id="btn-download-from-preview"
          class="btn-primary"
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
              d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
            />
          </svg>
          Downloaden
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCvStore } from "~/stores/cvStore";
import { CV_TEMPLATES } from "~/types/cv.types";
import type { TemplateId } from "~/types/cv.types";
import CvPreviewPanel from "~/components/cv/CvPreviewPanel.vue";

useHead({ title: "CV Voorbeeld — CVMaker" });

const cvStore = useCvStore();
const previewContainer = ref<HTMLElement | null>(null);
const route = useRoute();

const printMode = computed(() => route.query.print === "true");
const templateFromQuery = computed(
  () => route.query.template as TemplateId | undefined,
);
const activeTemplate = computed<TemplateId>(
  () => templateFromQuery.value ?? cvStore.selectedTemplate,
);
</script>
