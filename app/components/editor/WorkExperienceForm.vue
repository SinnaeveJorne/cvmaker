<template>
  <div class="editor-card">
    <div class="flex items-center justify-between mb-6">
      <h2 class="font-space text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
        <span>💼</span> Werkervaring
      </h2>
      <button id="btn-add-work" class="btn-secondary text-sm px-3 py-1.5" @click="cvStore.addWorkEntry()">
        + Toevoegen
      </button>
    </div>

    <div v-if="cvStore.cvData.workExperience.length === 0" class="text-center py-12 text-slate-400 dark:text-slate-500">
      <div class="text-4xl mb-3">💼</div>
      <p class="font-medium">Nog geen werkervaringen</p>
      <p class="text-sm mt-1">Klik op "Toevoegen" om te beginnen</p>
    </div>

    <div class="space-y-6">
      <div
        v-for="(job, index) in cvStore.cvData.workExperience"
        :key="job.id"
        class="border border-slate-100 dark:border-slate-800 rounded-2xl p-5 relative group hover:border-brand-200 dark:hover:border-brand-800 transition-colors"
      >
        <!-- Entry header -->
        <div class="flex items-center justify-between mb-4">
          <span class="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Functie {{ index + 1 }}</span>
          <button class="btn-ghost p-1.5 text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity" @click="cvStore.removeWorkEntry(job.id)">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="sm:col-span-2">
            <label class="label">Functietitel *</label>
            <input class="input-field" type="text" placeholder="Software Developer" :value="job.position" @input="update(job.id, 'position', $event)" />
          </div>
          <div>
            <label class="label">Bedrijf *</label>
            <input class="input-field" type="text" placeholder="Bedrijfsnaam" :value="job.company" @input="update(job.id, 'company', $event)" />
          </div>
          <div>
            <label class="label">Locatie</label>
            <input class="input-field" type="text" placeholder="Antwerpen, België" :value="job.location" @input="update(job.id, 'location', $event)" />
          </div>
          <div>
            <label class="label">Startdatum</label>
            <input class="input-field" type="text" placeholder="MM/JJJJ" :value="job.startDate" @input="update(job.id, 'startDate', $event)" />
          </div>
          <div>
            <label class="label">Einddatum</label>
            <div class="flex gap-2 items-center">
              <input class="input-field" type="text" :placeholder="job.current ? 'heden' : 'MM/JJJJ'" :value="job.endDate" :disabled="job.current" @input="update(job.id, 'endDate', $event)" />
            </div>
            <label class="flex items-center gap-2 mt-2 cursor-pointer">
              <input type="checkbox" :checked="job.current" class="w-4 h-4 rounded text-brand-600" @change="update(job.id, 'current', $event, true)" />
              <span class="text-sm text-slate-600 dark:text-slate-400">Huidige functie</span>
            </label>
          </div>
          <div class="sm:col-span-2">
            <label class="label">Taakomschrijving</label>
            <textarea class="input-field resize-none" rows="3" placeholder="Beschrijf uw taken en verantwoordelijkheden..." :value="job.description" @input="update(job.id, 'description', $event)" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCvStore } from '~/stores/cvStore'
import type { WorkEntry } from '~/types/cv.types'

const cvStore = useCvStore()

function update(id: string, field: keyof WorkEntry, event: Event, isCheckbox = false) {
  const val = isCheckbox
    ? (event.target as HTMLInputElement).checked
    : (event.target as HTMLInputElement).value
  cvStore.updateWorkEntry(id, { [field]: val } as Partial<WorkEntry>)
}
</script>
