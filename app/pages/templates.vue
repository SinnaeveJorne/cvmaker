<template>
  <div class="min-h-screen py-16">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="text-center mb-12">
        <span
          class="inline-block px-4 py-1.5 bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 text-sm font-semibold rounded-full mb-4"
          >Stap 3 van 5</span
        >
        <h1
          class="font-space text-4xl font-bold text-slate-900 dark:text-white mb-3"
        >
          Kies uw template
        </h1>
        <p class="text-slate-500 dark:text-slate-400">
          Elk design is gemaakt voor de Belgische & Nederlandse arbeidsmarkt
        </p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div
          v-for="template in CV_TEMPLATES"
          :key="template.id"
          :id="`template-card-${template.id}`"
          class="group cursor-pointer"
          @click="selectTemplate(template.id)"
        >
          <!-- Preview thumbnail -->
          <div
            class="relative h-80 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 mb-4 border-2"
            :class="
              cvStore.selectedTemplate === template.id
                ? 'border-brand-500 shadow-brand-500/20 shadow-2xl scale-[1.02]'
                : 'border-transparent group-hover:border-slate-300 dark:group-hover:border-slate-600 group-hover:scale-[1.01]'
            "
          >
            <!-- Render a miniature of each template -->
            <CvPreviewPanel
              :template="template.id"
              :scale="0.32"
              class="w-full h-full pointer-events-none"
            />

            <!-- Selected badge -->
            <div
              v-if="cvStore.selectedTemplate === template.id"
              class="absolute top-3 right-3 bg-brand-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg"
            >
              ✓ Geselecteerd
            </div>

            <!-- Hover overlay -->
            <div
              class="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-200"
            />
          </div>

          <h3 class="font-space font-bold text-slate-800 dark:text-white mb-1">
            {{ template.name }}
          </h3>
          <p class="text-sm text-slate-500 dark:text-slate-400 mb-2">
            {{ template.description }}
          </p>
          <div class="flex flex-wrap gap-1">
            <span
              v-for="tag in template.tags"
              :key="tag"
              class="text-xs px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-full"
              >{{ tag }}</span
            >
          </div>
        </div>
      </div>

      <div class="flex justify-between">
        <NuxtLink to="/editor" class="btn-secondary"
          >← Terug naar editor</NuxtLink
        >
        <NuxtLink to="/preview" id="btn-go-to-preview" class="btn-primary"
          >Bekijk voorbeeld →</NuxtLink
        >
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCvStore } from "~/stores/cvStore";
import { CV_TEMPLATES } from "~/types/cv.types";
import type { TemplateId } from "~/types/cv.types";
import CvPreviewPanel from "~/components/cv/CvPreviewPanel.vue";

useHead({ title: "Sjabloon Kiezen — CVMaker" });

const cvStore = useCvStore();

function selectTemplate(id: TemplateId) {
  cvStore.setTemplate(id);
}
</script>
