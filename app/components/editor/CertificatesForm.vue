<template>
  <div class="editor-card">
    <div class="flex items-center justify-between mb-6">
      <h2 class="font-space text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
        <span>🏆</span> Certificaten & Cursussen
      </h2>
      <button id="btn-add-certificate" class="btn-secondary text-sm px-3 py-1.5" @click="cvStore.addCertificateEntry()">+ Toevoegen</button>
    </div>

    <div v-if="cvStore.cvData.certificates.length === 0" class="text-center py-12 text-slate-400">
      <div class="text-4xl mb-3">🏆</div>
      <p class="font-medium">Nog geen certificaten</p>
    </div>

    <div class="space-y-4">
      <div v-for="cert in cvStore.cvData.certificates" :key="cert.id" class="border border-slate-100 dark:border-slate-800 rounded-2xl p-4 group hover:border-brand-200 dark:hover:border-brand-800 transition-colors">
        <div class="flex justify-end mb-3">
          <button class="p-1 text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity" @click="cvStore.removeCertificateEntry(cert.id)">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
          </button>
        </div>
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="sm:col-span-2">
            <label class="label">Naam certificaat *</label>
            <input class="input-field" type="text" placeholder="AWS Certified Solutions Architect" :value="cert.name" @input="update(cert.id, 'name', $event)" />
          </div>
          <div>
            <label class="label">Uitgegeven door</label>
            <input class="input-field" type="text" placeholder="Amazon Web Services" :value="cert.issuer" @input="update(cert.id, 'issuer', $event)" />
          </div>
          <div>
            <label class="label">Datum</label>
            <input class="input-field" type="text" placeholder="MM/JJJJ" :value="cert.date" @input="update(cert.id, 'date', $event)" />
          </div>
          <div>
            <label class="label">Credential ID</label>
            <input class="input-field" type="text" placeholder="ABC-12345" :value="cert.credentialId" @input="update(cert.id, 'credentialId', $event)" />
          </div>
          <div>
            <label class="label">URL</label>
            <input class="input-field" type="url" placeholder="https://..." :value="cert.url" @input="update(cert.id, 'url', $event)" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCvStore } from '~/stores/cvStore'
import type { CertificateEntry } from '~/types/cv.types'

const cvStore = useCvStore()

function update(id: string, field: keyof CertificateEntry, event: Event) {
  cvStore.updateCertificateEntry(id, { [field]: (event.target as HTMLInputElement).value } as Partial<CertificateEntry>)
}
</script>
