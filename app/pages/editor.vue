<template>
  <div class="min-h-screen py-10">
    <div class="max-w-4xl mx-auto px-4 sm:px-6">
      <!-- Header -->
      <div class="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span class="inline-block px-3 py-1 bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 text-xs font-semibold rounded-full mb-2">Stap 2 van 5</span>
          <h1 class="font-space text-3xl font-bold text-slate-900 dark:text-white">CV Bewerken</h1>
          <p class="text-slate-500 dark:text-slate-400 text-sm mt-1">Controleer en pas uw gegevens aan</p>
        </div>
        <div class="flex items-center gap-3">
          <!-- Completion -->
          <div class="text-right">
            <p class="text-xs text-slate-500 dark:text-slate-400 mb-1">Volledigheid</p>
            <p class="text-2xl font-bold text-brand-600 dark:text-brand-400 font-space">{{ cvStore.completionPercentage }}%</p>
          </div>
          <div class="w-16 h-16 relative">
            <svg class="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15" fill="none" class="stroke-slate-200 dark:stroke-slate-700" stroke-width="3" />
              <circle cx="18" cy="18" r="15" fill="none" class="stroke-brand-500" stroke-width="3"
                      :stroke-dasharray="`${cvStore.completionPercentage * 0.94} 94`"
                      stroke-linecap="round"
                      style="transition: stroke-dasharray 0.7s ease" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Section tabs/nav -->
      <div class="flex gap-2 flex-wrap mb-8">
        <button
          v-for="section in sections"
          :key="section.id"
          :id="`tab-${section.id}`"
          class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium transition-all duration-200"
          :class="activeSection === section.id
            ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/20'
            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-brand-400'"
          @click="activeSection = section.id"
        >
          <span>{{ section.icon }}</span>
          <span class="hidden sm:inline">{{ section.label }}</span>
        </button>
      </div>

      <!-- Section forms -->
      <EditorPersonalInfoForm v-if="activeSection === 'personal'" />
      <EditorWorkExperienceForm v-if="activeSection === 'work'" />
      <EditorEducationForm v-if="activeSection === 'education'" />
      <EditorSkillsForm v-if="activeSection === 'skills'" />
      <EditorLanguagesForm v-if="activeSection === 'languages'" />
      <EditorCertificatesForm v-if="activeSection === 'certificates'" />
      <EditorHobbiesForm v-if="activeSection === 'hobbies'" />

      <!-- Navigation -->
      <div class="flex justify-between mt-8">
        <NuxtLink to="/upload" class="btn-secondary">
          ← Terug naar upload
        </NuxtLink>
        <NuxtLink to="/templates" id="btn-go-to-templates" class="btn-primary">
          Sjabloon kiezen →
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCvStore } from '~/stores/cvStore'

useHead({ title: 'CV Bewerken — CVMaker' })

const cvStore = useCvStore()
const activeSection = ref('personal')

const sections = [
  { id: 'personal', label: 'Persoonlijk', icon: '👤' },
  { id: 'work', label: 'Werkervaring', icon: '💼' },
  { id: 'education', label: 'Opleiding', icon: '🎓' },
  { id: 'skills', label: 'Vaardigheden', icon: '⚡' },
  { id: 'languages', label: 'Talen', icon: '🌍' },
  { id: 'certificates', label: 'Certificaten', icon: '🏆' },
  { id: 'hobbies', label: 'Interesses', icon: '🎯' },
]
</script>
