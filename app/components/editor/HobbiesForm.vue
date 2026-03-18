<template>
  <div class="editor-card">
    <div class="flex items-center justify-between mb-6">
      <h2 class="font-space text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
        <span>🎯</span> Interesses & Hobbies
      </h2>
      <button id="btn-add-hobby" class="btn-secondary text-sm px-3 py-1.5" @click="cvStore.addHobbyEntry()">+ Toevoegen</button>
    </div>

    <div v-if="cvStore.cvData.hobbies.length === 0" class="text-center py-12 text-slate-400">
      <div class="text-4xl mb-3">🎯</div>
      <p class="font-medium">Nog geen interesses</p>
    </div>

    <div class="flex flex-wrap gap-3">
      <div
        v-for="hobby in cvStore.cvData.hobbies"
        :key="hobby.id"
        class="flex items-center gap-2 px-3 py-2 border border-slate-200 dark:border-slate-700 rounded-xl group hover:border-brand-400 transition-colors"
      >
        <input class="bg-transparent border-none outline-none text-sm text-slate-700 dark:text-slate-300 w-32" type="text" placeholder="Interesse..." :value="hobby.name" @input="cvStore.updateHobbyEntry(hobby.id, { name: ($event.target as HTMLInputElement).value })" />
        <button class="text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity" @click="cvStore.removeHobbyEntry(hobby.id)">
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCvStore } from '~/stores/cvStore'

const cvStore = useCvStore()
</script>
