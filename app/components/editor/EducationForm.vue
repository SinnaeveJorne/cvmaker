<template>
  <div class="editor-card">
    <div class="flex items-center justify-between mb-6">
      <h2 class="font-space text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
        <span>🎓</span> Opleiding
      </h2>
      <button id="btn-add-education" class="btn-secondary text-sm px-3 py-1.5" @click="cvStore.addEducationEntry()">
        + Toevoegen
      </button>
    </div>

    <div v-if="cvStore.cvData.education.length === 0" class="text-center py-12 text-slate-400 dark:text-slate-500">
      <div class="text-4xl mb-3">🎓</div>
      <p class="font-medium">Nog geen opleidingen</p>
      <p class="text-sm mt-1">Klik op "Toevoegen" om te beginnen</p>
    </div>

    <div class="space-y-6">
      <div
        v-for="(edu, index) in cvStore.cvData.education"
        :key="edu.id"
        class="border border-slate-100 dark:border-slate-800 rounded-2xl p-5 relative group hover:border-brand-200 dark:hover:border-brand-800 transition-colors"
      >
        <div class="flex items-center justify-between mb-4">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Opleiding {{ index + 1 }}</span>
          <button class="btn-ghost p-1.5 text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity" @click="cvStore.removeEducationEntry(edu.id)">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="label">Instelling *</label>
            <input class="input-field" type="text" placeholder="KU Leuven" :value="edu.institution" @input="update(edu.id, 'institution', $event)" />
          </div>
          <div>
            <label class="label">Diploma / Niveau</label>
            <input class="input-field" type="text" placeholder="Master, Bachelor, HBO..." :value="edu.degree" @input="update(edu.id, 'degree', $event)" />
          </div>
          <div class="sm:col-span-2">
            <label class="label">Studierichting *</label>
            <input class="input-field" type="text" placeholder="Informatica" :value="edu.fieldOfStudy" @input="update(edu.id, 'fieldOfStudy', $event)" />
          </div>
          <div>
            <label class="label">Startjaar</label>
            <input class="input-field" type="text" placeholder="2018" :value="edu.startDate" @input="update(edu.id, 'startDate', $event)" />
          </div>
          <div>
            <label class="label">Eindjaar</label>
            <input class="input-field" type="text" :placeholder="edu.current ? 'heden' : '2022'" :value="edu.endDate" :disabled="edu.current" @input="update(edu.id, 'endDate', $event)" />
            <label class="flex items-center gap-2 mt-2 cursor-pointer">
              <input type="checkbox" :checked="edu.current" class="w-4 h-4 rounded text-brand-600" @change="update(edu.id, 'current', $event, true)" />
              <span class="text-sm text-slate-600 dark:text-slate-400">Momenteel bezig</span>
            </label>
          </div>
          <div>
            <label class="label">Locatie</label>
            <input class="input-field" type="text" placeholder="Leuven" :value="edu.location" @input="update(edu.id, 'location', $event)" />
          </div>
          <div>
            <label class="label">Resultaat / Graad</label>
            <input class="input-field" type="text" placeholder="Grote onderscheiding" :value="edu.grade" @input="update(edu.id, 'grade', $event)" />
          </div>
          <div class="sm:col-span-2">
            <label class="label">Bijkomende info</label>
            <textarea class="input-field resize-none" rows="2" placeholder="Masterproef, relevante vakken..." :value="edu.description" @input="update(edu.id, 'description', $event)" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCvStore } from '~/stores/cvStore'
import type { EducationEntry } from '~/types/cv.types'

const cvStore = useCvStore()

function update(id: string, field: keyof EducationEntry, event: Event, isCheckbox = false) {
  const val = isCheckbox
    ? (event.target as HTMLInputElement).checked
    : (event.target as HTMLInputElement).value
  cvStore.updateEducationEntry(id, { [field]: val } as Partial<EducationEntry>)
}
</script>
