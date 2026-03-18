<template>
  <div class="editor-card">
    <h2
      class="font-space text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2"
    >
      <span>👤</span> Persoonlijke Gegevens
    </h2>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <div>
        <label class="label" for="firstName">Voornaam *</label>
        <input
          id="firstName"
          class="input-field"
          type="text"
          placeholder="Jan"
          :value="info.firstName"
          @input="update('firstName', $event)"
        />
      </div>
      <div>
        <label class="label" for="lastName">Achternaam *</label>
        <input
          id="lastName"
          class="input-field"
          type="text"
          placeholder="Janssen"
          :value="info.lastName"
          @input="update('lastName', $event)"
        />
      </div>
      <div>
        <label class="label" for="email">E-mailadres *</label>
        <input
          id="email"
          class="input-field"
          type="email"
          placeholder="jan@voorbeeld.be"
          :value="info.email"
          @input="update('email', $event)"
        />
      </div>
      <div>
        <label class="label" for="phone">Telefoonnummer</label>
        <input
          id="phone"
          class="input-field"
          type="tel"
          placeholder="+32 4XX XX XX XX"
          :value="info.phone"
          @input="update('phone', $event)"
        />
      </div>
      <div>
        <label class="label" for="dateOfBirth">Geboortedatum</label>
        <input
          id="dateOfBirth"
          class="input-field"
          type="text"
          placeholder="DD/MM/JJJJ"
          :value="info.dateOfBirth"
          @input="update('dateOfBirth', $event)"
        />
      </div>
      <div>
        <label class="label" for="placeOfBirth">Geboorteplaats</label>
        <input
          id="placeOfBirth"
          class="input-field"
          type="text"
          placeholder="Antwerpen"
          :value="info.placeOfBirth"
          @input="update('placeOfBirth', $event)"
        />
      </div>
      <div>
        <label class="label" for="nationality">Nationaliteit</label>
        <input
          id="nationality"
          class="input-field"
          type="text"
          placeholder="Belgisch"
          :value="info.nationality"
          @input="update('nationality', $event)"
        />
      </div>
      <div>
        <label class="label" for="driverLicense">Rijbewijs</label>
        <input
          id="driverLicense"
          class="input-field"
          type="text"
          placeholder="B"
          :value="info.driverLicense"
          @input="update('driverLicense', $event)"
        />
      </div>
      <div class="sm:col-span-2">
        <label class="label" for="address">Adres</label>
        <input
          id="address"
          class="input-field"
          type="text"
          placeholder="Meir 1"
          :value="info.address"
          @input="update('address', $event)"
        />
      </div>
      <div>
        <label class="label" for="postalCode">Postcode</label>
        <input
          id="postalCode"
          class="input-field"
          type="text"
          placeholder="2000"
          :value="info.postalCode"
          @input="update('postalCode', $event)"
        />
      </div>
      <div>
        <label class="label" for="city">Stad</label>
        <input
          id="city"
          class="input-field"
          type="text"
          placeholder="Antwerpen"
          :value="info.city"
          @input="update('city', $event)"
        />
      </div>
      <div>
        <label class="label" for="linkedin">LinkedIn URL</label>
        <input
          id="linkedin"
          class="input-field"
          type="url"
          placeholder="linkedin.com/in/janjanssen"
          :value="info.linkedin"
          @input="update('linkedin', $event)"
        />
      </div>
      <div>
        <label class="label" for="website">Website / Portfolio</label>
        <input
          id="website"
          class="input-field"
          type="url"
          placeholder="www.janjanssen.be"
          :value="info.website"
          @input="update('website', $event)"
        />
      </div>
    </div>

    <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div class="flex items-center gap-3">
        <input
          id="showPhoto"
          type="checkbox"
          class="h-4 w-4"
          :checked="info.showPhoto"
          @change="update('showPhoto', $event)"
        />
        <label
          class="text-sm text-slate-600 dark:text-slate-300"
          for="showPhoto"
          >Toon profielfoto</label
        >
      </div>
      <div class="flex items-center gap-3">
        <input
          id="photo"
          type="file"
          accept="image/*"
          class="input-field"
          @change="onPhotoSelected"
          :disabled="!info.showPhoto"
        />
        <button
          v-if="info.photo"
          class="btn-ghost text-red-500"
          type="button"
          @click="clearPhoto"
        >
          Verwijderen
        </button>
      </div>
      <div v-if="info.photo" class="sm:col-span-2">
        <img
          :src="info.photo"
          alt="Profielfoto"
          class="h-20 w-20 rounded-full object-cover border border-slate-200 dark:border-slate-700"
        />
      </div>
    </div>

    <!-- Summary -->
    <div class="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
      <label class="label" for="summary"
        >Professionele samenvatting / Profiel</label
      >
      <textarea
        id="summary"
        class="input-field resize-none"
        rows="5"
        placeholder="Korte beschrijving van uw profiel, sterke punten en carrièredoelen..."
        :value="cvStore.cvData.summary"
        @input="updateSummary"
      />
      <p class="text-xs text-slate-400 mt-1">
        {{ cvStore.cvData.summary.length }}/600 tekens aanbevolen
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCvStore } from "~/stores/cvStore";
import type { PersonalInfo } from "~/types/cv.types";

const cvStore = useCvStore();
const info = computed(() => cvStore.cvData.personalInfo);

function update(field: keyof PersonalInfo, event: Event) {
  const target = event.target as HTMLInputElement;
  const value = target.type === "checkbox" ? target.checked : target.value;
  cvStore.updatePersonalInfo({ [field]: value as PersonalInfo[typeof field] });
}

function updateSummary(event: Event) {
  cvStore.updateSummary((event.target as HTMLTextAreaElement).value);
}

function onPhotoSelected(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    cvStore.updatePersonalInfo({
      photo: String(reader.result),
      showPhoto: true,
    });
  };
  reader.readAsDataURL(file);
}

function clearPhoto() {
  cvStore.updatePersonalInfo({ photo: "" });
}
</script>
