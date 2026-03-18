<template>
  <!-- LEUVEN TEMPLATE: Dark mode, asymmetric grid, neon green accents -->
  <div class="leuven-cv" :class="{ mini: mini }">
    <!-- Left accent bar -->
    <div class="leuven-accent-bar" />

    <!-- Header area -->
    <header class="leuven-header">
      <div class="leuven-section-num">00</div>
      <div class="leuven-name-row">
        <div>
          <h1 class="leuven-name">
            {{ cv.personalInfo.firstName }}<br /><span
              class="leuven-lastname"
              >{{ cv.personalInfo.lastName }}</span
            >
          </h1>
        </div>
        <div
          v-if="showPhoto"
          class="leuven-photo"
          :style="{ backgroundImage: `url(${cv.personalInfo.photo})` }"
        />
      </div>
      <div class="leuven-contact-row">
        <span v-if="cv.personalInfo.email" class="leuven-contact-item">{{
          cv.personalInfo.email
        }}</span>
        <span v-if="cv.personalInfo.phone" class="leuven-contact-item">{{
          cv.personalInfo.phone
        }}</span>
        <span v-if="cv.personalInfo.city" class="leuven-contact-item">{{
          cv.personalInfo.city
        }}</span>
        <span v-if="cv.personalInfo.linkedin" class="leuven-contact-item">{{
          cv.personalInfo.linkedin
        }}</span>
      </div>
    </header>

    <!-- Grid layout: main (2/3) + side (1/3) -->
    <div class="leuven-grid">
      <!-- Main column -->
      <main class="leuven-main">
        <!-- Summary -->
        <section v-if="cv.summary" class="leuven-section">
          <div class="leuven-section-label">
            <span class="leuven-section-num">01</span>
            <h2 class="leuven-section-title">Profiel</h2>
          </div>
          <p class="leuven-body">{{ cv.summary }}</p>
        </section>

        <!-- Work Experience -->
        <section v-if="cv.workExperience.length > 0" class="leuven-section">
          <div class="leuven-section-label">
            <span class="leuven-section-num">02</span>
            <h2 class="leuven-section-title">Werkervaring</h2>
          </div>
          <div
            v-for="job in cv.workExperience"
            :key="job.id"
            class="leuven-entry"
          >
            <div class="leuven-entry-dot" />
            <div class="leuven-entry-content">
              <div class="leuven-entry-header">
                <p class="leuven-entry-title">{{ job.position }}</p>
                <span class="leuven-entry-date"
                  >{{ job.startDate }} –
                  {{ job.current ? "heden" : job.endDate }}</span
                >
              </div>
              <p class="leuven-entry-company">
                {{ job.company
                }}<span v-if="job.location"> / {{ job.location }}</span>
              </p>
              <p v-if="job.description" class="leuven-body mt-1">
                {{ job.description }}
              </p>
            </div>
          </div>
        </section>

        <!-- Education -->
        <section v-if="cv.education.length > 0" class="leuven-section">
          <div class="leuven-section-label">
            <span class="leuven-section-num">03</span>
            <h2 class="leuven-section-title">Opleiding</h2>
          </div>
          <div v-for="edu in cv.education" :key="edu.id" class="leuven-entry">
            <div class="leuven-entry-dot" />
            <div class="leuven-entry-content">
              <div class="leuven-entry-header">
                <p class="leuven-entry-title">
                  {{ edu.degree }} {{ edu.fieldOfStudy }}
                </p>
                <span class="leuven-entry-date"
                  >{{ edu.startDate }} –
                  {{ edu.current ? "heden" : edu.endDate }}</span
                >
              </div>
              <p class="leuven-entry-company">{{ edu.institution }}</p>
            </div>
          </div>
        </section>
      </main>

      <!-- Side column -->
      <aside class="leuven-aside">
        <!-- Skills -->
        <section v-if="cv.skills.length > 0" class="leuven-side-section">
          <div class="leuven-section-label">
            <span class="leuven-section-num-sm">04</span>
            <h2 class="leuven-side-title">Skills</h2>
          </div>
          <div class="leuven-skill-list">
            <span
              v-for="skill in cv.skills"
              :key="skill.id"
              class="leuven-skill-tag"
              >{{ skill.name }}</span
            >
          </div>
        </section>

        <!-- Languages -->
        <section v-if="cv.languages.length > 0" class="leuven-side-section">
          <div class="leuven-section-label">
            <span class="leuven-section-num-sm">05</span>
            <h2 class="leuven-side-title">Talen</h2>
          </div>
          <div v-for="lang in cv.languages" :key="lang.id" class="leuven-lang">
            <span class="leuven-lang-name">{{ lang.language }}</span>
            <span class="leuven-lang-level">{{ lang.level }}</span>
          </div>
        </section>

        <!-- Certificates -->
        <section v-if="cv.certificates.length > 0" class="leuven-side-section">
          <div class="leuven-section-label">
            <span class="leuven-section-num-sm">06</span>
            <h2 class="leuven-side-title">Certificaten</h2>
          </div>
          <div
            v-for="cert in cv.certificates"
            :key="cert.id"
            class="leuven-cert"
          >
            <p class="leuven-cert-name">{{ cert.name }}</p>
            <p class="leuven-cert-sub">{{ cert.issuer }}</p>
          </div>
        </section>

        <!-- Hobbies -->
        <section v-if="cv.hobbies.length > 0" class="leuven-side-section">
          <div class="leuven-section-label">
            <span class="leuven-section-num-sm">07</span>
            <h2 class="leuven-side-title">Interesses</h2>
          </div>
          <div class="leuven-skill-list">
            <span
              v-for="h in cv.hobbies"
              :key="h.id"
              class="leuven-skill-tag"
              >{{ h.name }}</span
            >
          </div>
        </section>
      </aside>
    </div>

    <footer class="leuven-footer">{{ cv.references }}</footer>
  </div>
</template>

<script setup lang="ts">
import { useCvStore } from "~/stores/cvStore";

defineProps<{ mini?: boolean }>();
const cvStore = useCvStore();
const cv = computed(() => cvStore.cvData);
const showPhoto = computed(
  () => cv.value.personalInfo.showPhoto && !!cv.value.personalInfo.photo,
);
</script>

<style scoped>
.leuven-cv {
  width: 210mm;
  min-height: 297mm;
  background: #0d0d1a;
  font-family: "Inter", sans-serif;
  font-size: 9pt;
  color: #e0e0f0;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

.leuven-cv.mini {
  width: 100%;
  min-height: 100%;
  font-size: 5.5pt;
}

.leuven-accent-bar {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: linear-gradient(180deg, #39ff14, #00d4aa, #39ff14);
  z-index: 10;
}

.leuven-header {
  padding: 10mm 10mm 6mm 10mm;
  border-bottom: 1px solid rgba(57, 255, 20, 0.2);
}

.leuven-name-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 6mm;
}

.leuven-photo {
  width: 20mm;
  height: 20mm;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid rgba(57, 255, 20, 0.6);
  flex-shrink: 0;
}

.leuven-photo {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.leuven-section-num {
  font-family: "Space Grotesk", sans-serif;
  font-size: 32pt;
  font-weight: 900;
  color: rgba(57, 255, 20, 0.12);
  line-height: 1;
  margin-bottom: -4mm;
}

.leuven-name {
  font-family: "Space Grotesk", sans-serif;
  font-size: 26pt;
  font-weight: 800;
  color: #ffffff;
  line-height: 1.05;
  letter-spacing: -1px;
}

.leuven-lastname {
  color: #39ff14;
}

.leuven-contact-row {
  display: flex;
  flex-wrap: wrap;
  gap: 2mm 5mm;
  margin-top: 3mm;
}

.leuven-contact-item {
  font-size: 7.5pt;
  color: rgba(224, 224, 240, 0.6);
}

.leuven-grid {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 62mm;
}

.leuven-main {
  padding: 7mm 6mm 7mm 10mm;
  border-right: 1px solid rgba(57, 255, 20, 0.1);
}

.leuven-aside {
  padding: 7mm 8mm;
  background: rgba(57, 255, 20, 0.03);
}

.leuven-section {
  margin-bottom: 6mm;
}

.leuven-section-label {
  display: flex;
  align-items: center;
  gap: 2mm;
  margin-bottom: 3mm;
}

.leuven-section-title {
  font-family: "Space Grotesk", sans-serif;
  font-size: 10pt;
  font-weight: 700;
  color: #39ff14;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.leuven-section-num {
  font-family: "Space Grotesk", sans-serif;
  font-size: 14pt;
  font-weight: 900;
  color: rgba(57, 255, 20, 0.25);
  line-height: 1;
}

.leuven-section-num-sm {
  font-family: "Space Grotesk", sans-serif;
  font-size: 11pt;
  font-weight: 900;
  color: rgba(57, 255, 20, 0.2);
  line-height: 1;
}

.leuven-entry {
  display: flex;
  gap: 3mm;
  margin-bottom: 4mm;
  align-items: flex-start;
}

.leuven-entry-dot {
  width: 6px;
  height: 6px;
  background: #39ff14;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 3.5px;
  box-shadow: 0 0 6px #39ff14;
}

.leuven-entry-content {
  flex: 1;
}

.leuven-entry-header {
  display: flex;
  justify-content: space-between;
  gap: 3mm;
}

.leuven-entry-title {
  font-weight: 600;
  font-size: 9pt;
  color: #ffffff;
}

.leuven-entry-company {
  font-size: 7.5pt;
  color: rgba(224, 224, 240, 0.5);
  margin-top: 0.5mm;
}

.leuven-entry-date {
  font-size: 7pt;
  color: #39ff14;
  white-space: nowrap;
  flex-shrink: 0;
  font-style: italic;
}

.leuven-body {
  font-size: 8pt;
  color: rgba(224, 224, 240, 0.75);
  line-height: 1.55;
}

/* Aside */
.leuven-side-section {
  margin-bottom: 5mm;
  padding-bottom: 4mm;
  border-bottom: 1px solid rgba(57, 255, 20, 0.08);
}

.leuven-side-title {
  font-family: "Space Grotesk", sans-serif;
  font-size: 8.5pt;
  font-weight: 700;
  color: #39ff14;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.leuven-skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5mm;
  margin-top: 2mm;
}

.leuven-skill-tag {
  font-size: 7pt;
  padding: 0.8mm 2.5mm;
  border: 1px solid rgba(57, 255, 20, 0.35);
  color: rgba(57, 255, 20, 0.85);
  border-radius: 20px;
  background: rgba(57, 255, 20, 0.05);
}

.leuven-lang {
  display: flex;
  justify-content: space-between;
  font-size: 8pt;
  color: rgba(224, 224, 240, 0.8);
  margin-bottom: 1.5mm;
  margin-top: 2mm;
}

.leuven-lang-name {
  font-weight: 600;
  color: #fff;
}
.leuven-lang-level {
  color: #39ff14;
  font-size: 7pt;
  font-style: italic;
}

.leuven-cert {
  margin-bottom: 2mm;
  margin-top: 2mm;
}

.leuven-cert-name {
  font-size: 8pt;
  font-weight: 600;
  color: #e0e0f0;
}

.leuven-cert-sub {
  font-size: 7pt;
  color: rgba(224, 224, 240, 0.5);
}

.leuven-footer {
  padding: 3mm 10mm;
  border-top: 1px solid rgba(57, 255, 20, 0.15);
  font-size: 7pt;
  color: rgba(57, 255, 20, 0.4);
  font-style: italic;
  text-align: center;
}

@media print {
  .leuven-cv {
    width: 100%;
    min-height: 100%;
  }
}
</style>
