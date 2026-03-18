<template>
  <div class="editor-card">
    <div class="flex items-center justify-between mb-6">
      <h2 class="font-space text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
        <span>⚡</span> Vaardigheden
      </h2>
      <button id="btn-add-skill" class="btn-secondary text-sm px-3 py-1.5" @click="cvStore.addSkillEntry()">+ Toevoegen</button>
    </div>

    <div v-if="cvStore.cvData.skills.length === 0" class="text-center py-12 text-slate-400">
      <div class="text-4xl mb-3">⚡</div>
      <p class="font-medium">Nog geen vaardigheden</p>
    </div>

    <div class="grid sm:grid-cols-2 gap-4">
      <div
        v-for="skill in cvStore.cvData.skills"
        :key="skill.id"
        class="flex items-center gap-3 p-3 border border-slate-100 dark:border-slate-800 rounded-xl group hover:border-brand-200 dark:hover:border-brand-800 transition-colors"
      >
        <div class="flex-1 min-w-0 space-y-2">
          <input class="input-field text-sm py-1.5" type="text" placeholder="Naam vaardigheid" :value="skill.name" @input="update(skill.id, 'name', $event)" />
          <div class="flex gap-2">
            <select class="input-field text-xs py-1 flex-1" :value="skill.level" @change="update(skill.id, 'level', $event)">
              <option value="beginner">Beginner</option>
              <option value="intermediate">Gevorderd</option>
              <option value="advanced">Expert</option>
              <option value="expert">Meester</option>
            </select>
            <select class="input-field text-xs py-1 flex-1" :value="skill.category" @change="update(skill.id, 'category', $event)">
              <option value="technical">Technisch</option>
              <option value="soft">Soft skill</option>
              <option value="tool">Tool</option>
              <option value="other">Overig</option>
            </select>
          </div>
        </div>
        <button class="p-1.5 text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" @click="cvStore.removeSkillEntry(skill.id)">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCvStore } from '~/stores/cvStore'
import type { SkillEntry } from '~/types/cv.types'

const cvStore = useCvStore()

function update(id: string, field: keyof SkillEntry, event: Event) {
  cvStore.updateSkillEntry(id, { [field]: (event.target as HTMLSelectElement | HTMLInputElement).value } as Partial<SkillEntry>)
}
</script>
