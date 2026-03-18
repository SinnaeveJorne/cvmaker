<template>
  <div class="editor-card">
    <div class="flex items-center justify-between mb-6">
      <h2 class="font-space text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
        <span>🌍</span> Talen
      </h2>
      <button id="btn-add-language" class="btn-secondary text-sm px-3 py-1.5" @click="cvStore.addLanguageEntry()">+ Toevoegen</button>
    </div>

    <div v-if="cvStore.cvData.languages.length === 0" class="text-center py-12 text-slate-400">
      <div class="text-4xl mb-3">🌍</div>
      <p class="font-medium">Nog geen talen</p>
    </div>

    <div class="grid sm:grid-cols-2 gap-4">
      <div
        v-for="lang in cvStore.cvData.languages"
        :key="lang.id"
        class="flex items-center gap-3 p-3 border border-slate-100 dark:border-slate-800 rounded-xl group hover:border-brand-200 dark:hover:border-brand-800 transition-colors"
      >
        <div class="flex-1 min-w-0 space-y-2">
          <input class="input-field text-sm py-1.5" type="text" placeholder="Taal (bv. Nederlands)" :value="lang.language" @input="update(lang.id, 'language', $event)" />
          <select class="input-field text-sm py-1.5" :value="lang.level" @change="update(lang.id, 'level', $event)">
            <option value="moedertaal">Moedertaal</option>
            <option value="vloeiend">Vloeiend</option>
            <option value="gevorderd">Gevorderd</option>
            <option value="basis">Basis</option>
            <option value="beginner">Beginner</option>
          </select>
        </div>
        <button class="p-1.5 text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity" @click="cvStore.removeLanguageEntry(lang.id)">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCvStore } from '~/stores/cvStore'
import type { LanguageEntry } from '~/types/cv.types'

const cvStore = useCvStore()

function update(id: string, field: keyof LanguageEntry, event: Event) {
  cvStore.updateLanguageEntry(id, { [field]: (event.target as HTMLSelectElement | HTMLInputElement).value } as Partial<LanguageEntry>)
}
</script>
