<template>
  <!-- BRUSSEL TEMPLATE: Corporate / Classic, blueprint watermark -->
  <div class="brussel-cv" :class="{ mini: mini }">
    <!-- Blueprint watermark background -->
    <div class="brussel-watermark" />

    <!-- Header -->
    <header class="brussel-header">
      <div class="brussel-header-inner">
        <div class="brussel-name-row">
          <div
            v-if="showPhoto"
            class="brussel-photo"
            :style="{ backgroundImage: `url(${cv.personalInfo.photo})` }"
          />
          <div>
            <h1 class="brussel-name">
              {{ cv.personalInfo.firstName }}
              <span class="brussel-lastname">{{
                cv.personalInfo.lastName
              }}</span>
            </h1>
            <div class="brussel-divider" />
            <p
              v-if="cv.personalInfo.city || cv.personalInfo.dateOfBirth"
              class="brussel-subtitle"
            >
              {{
                [
                  cv.personalInfo.city,
                  cv.personalInfo.dateOfBirth,
                  cv.personalInfo.nationality,
                ]
                  .filter(Boolean)
                  .join("  ·  ")
              }}
            </p>
          </div>
        </div>
        <div class="brussel-header-contact">
          <p v-if="cv.personalInfo.email">📧 {{ cv.personalInfo.email }}</p>
          <p v-if="cv.personalInfo.phone">📱 {{ cv.personalInfo.phone }}</p>
          <p v-if="cv.personalInfo.linkedin">
            🔗 {{ cv.personalInfo.linkedin }}
          </p>
          <p v-if="cv.personalInfo.driverLicense">
            🚗 Rijbewijs {{ cv.personalInfo.driverLicense }}
          </p>
        </div>
      </div>
    </header>

    <!-- Content -->
    <div class="brussel-content">
      <!-- Summary -->
      <section v-if="cv.summary" class="brussel-section">
        <h2 class="brussel-section-title">Professioneel Profiel</h2>
        <p class="brussel-body">{{ cv.summary }}</p>
      </section>

      <!-- Work Experience -->
      <section v-if="cv.workExperience.length > 0" class="brussel-section">
        <h2 class="brussel-section-title">Werkervaring</h2>
        <div
          v-for="job in cv.workExperience"
          :key="job.id"
          class="brussel-entry"
        >
          <div class="brussel-entry-row">
            <div class="brussel-entry-marker" />
            <div class="brussel-entry-body">
              <div class="brussel-entry-header">
                <div>
                  <p class="brussel-entry-title">{{ job.position }}</p>
                  <p class="brussel-entry-company">
                    {{ job.company
                    }}<span v-if="job.location"> — {{ job.location }}</span>
                  </p>
                </div>
                <span class="brussel-entry-date"
                  >{{ job.startDate }} –
                  {{ job.current ? "heden" : job.endDate }}</span
                >
              </div>
              <p v-if="job.description" class="brussel-body mt-1">
                {{ job.description }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Two column: Education + Skills -->
      <div class="brussel-two-col">
        <section v-if="cv.education.length > 0" class="brussel-section">
          <h2 class="brussel-section-title">Opleiding</h2>
          <div v-for="edu in cv.education" :key="edu.id" class="brussel-entry">
            <div class="brussel-entry-row">
              <div class="brussel-entry-marker" />
              <div class="brussel-entry-body">
                <p class="brussel-entry-title">
                  {{ edu.degree }} {{ edu.fieldOfStudy }}
                </p>
                <p class="brussel-entry-company">{{ edu.institution }}</p>
                <p class="brussel-entry-date-sm">
                  {{ edu.startDate }} –
                  {{ edu.current ? "heden" : edu.endDate }}
                </p>
              </div>
            </div>
          </div>
        </section>

        <div>
          <!-- Skills -->
          <section v-if="cv.skills.length > 0" class="brussel-section">
            <h2 class="brussel-section-title">Vaardigheden</h2>
            <div
              v-for="skill in cv.skills"
              :key="skill.id"
              class="brussel-skill"
            >
              <span class="brussel-skill-name">{{ skill.name }}</span>
              <div class="brussel-skill-dots">
                <span
                  v-for="n in 5"
                  :key="n"
                  class="brussel-dot"
                  :class="{ filled: n <= skillDots(skill.level) }"
                />
              </div>
            </div>
          </section>

          <!-- Languages -->
          <section v-if="cv.languages.length > 0" class="brussel-section">
            <h2 class="brussel-section-title">Talen</h2>
            <div
              v-for="lang in cv.languages"
              :key="lang.id"
              class="brussel-lang"
            >
              <span>{{ lang.language }}</span>
              <span class="brussel-lang-level">{{ lang.level }}</span>
            </div>
          </section>
        </div>
      </div>

      <!-- Certificates & Hobbies row -->
      <div class="brussel-two-col">
        <section v-if="cv.certificates.length > 0" class="brussel-section">
          <h2 class="brussel-section-title">Certificaten</h2>
          <div
            v-for="cert in cv.certificates"
            :key="cert.id"
            class="brussel-cert"
          >
            <p class="brussel-entry-title">{{ cert.name }}</p>
            <p class="brussel-entry-company">
              {{ cert.issuer }}<span v-if="cert.date"> · {{ cert.date }}</span>
            </p>
          </div>
        </section>

        <section v-if="cv.hobbies.length > 0" class="brussel-section">
          <h2 class="brussel-section-title">Interesses</h2>
          <p class="brussel-body">
            {{ cv.hobbies.map((h) => h.name).join(" · ") }}
          </p>
        </section>
      </div>
    </div>

    <footer class="brussel-footer">{{ cv.references }}</footer>
  </div>
</template>

<script setup lang="ts">
import { useCvStore } from "~/stores/cvStore";
import type { SkillLevel } from "~/types/cv.types";

defineProps<{ mini?: boolean }>();
const cvStore = useCvStore();
const cv = computed(() => cvStore.cvData);
const showPhoto = computed(
  () => cv.value.personalInfo.showPhoto && !!cv.value.personalInfo.photo,
);

function skillDots(level: SkillLevel) {
  return { beginner: 1, intermediate: 2, advanced: 4, expert: 5 }[level];
}
</script>

<style scoped>
.brussel-cv {
  width: 210mm;
  min-height: 297mm;
  background: #f8fafc;
  font-family: "Inter", sans-serif;
  font-size: 9pt;
  color: #1e3a5f;
  position: relative;
  display: flex;
  flex-direction: column;
}

.brussel-cv.mini {
  width: 100%;
  min-height: 100%;
  font-size: 6pt;
}

/* Blueprint watermark */
.brussel-watermark {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(30, 58, 95, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(30, 58, 95, 0.04) 1px, transparent 1px);
  background-size: 8mm 8mm;
  pointer-events: none;
}

.brussel-header {
  background: #1e3a5f;
  padding: 8mm 10mm;
  position: relative;
}

.brussel-header::before {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #c0c8d4, #8fa0b4, #1e3a5f);
}

.brussel-header-inner {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8mm;
}

.brussel-name-row {
  display: flex;
  align-items: center;
  gap: 5mm;
}

.brussel-photo {
  width: 20mm;
  height: 20mm;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid rgba(255, 255, 255, 0.6);
  flex-shrink: 0;
}

.brussel-photo {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.brussel-name {
  font-family: "Space Grotesk", sans-serif;
  font-size: 22pt;
  font-weight: 700;
  color: #fff;
  line-height: 1.1;
  letter-spacing: -0.5px;
}

.brussel-lastname {
  color: #c0c8d4;
}

.brussel-divider {
  height: 2px;
  width: 20mm;
  background: linear-gradient(90deg, #c0c8d4, transparent);
  margin: 2mm 0;
}

.brussel-subtitle {
  font-size: 8pt;
  color: rgba(255, 255, 255, 0.6);
  letter-spacing: 0.3px;
}

.brussel-header-contact {
  text-align: right;
  display: flex;
  flex-direction: column;
  gap: 1.5mm;
}

.brussel-header-contact p {
  font-size: 7.5pt;
  color: rgba(255, 255, 255, 0.75);
}

.brussel-content {
  flex: 1;
  padding: 7mm 10mm;
}

.brussel-section {
  margin-bottom: 6mm;
}

.brussel-section-title {
  font-family: "Space Grotesk", sans-serif;
  font-size: 8pt;
  font-weight: 700;
  color: #1e3a5f;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  border-bottom: 1.5px solid #1e3a5f;
  padding-bottom: 1mm;
  margin-bottom: 3mm;
}

.brussel-entry-row {
  display: flex;
  gap: 3mm;
  align-items: flex-start;
  margin-bottom: 3mm;
}

.brussel-entry-marker {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #1e3a5f;
  flex-shrink: 0;
  margin-top: 3.5px;
}

.brussel-entry-body {
  flex: 1;
}

.brussel-entry-header {
  display: flex;
  justify-content: space-between;
  gap: 4mm;
}

.brussel-entry-title {
  font-weight: 600;
  font-size: 9pt;
  color: #1e3a5f;
}

.brussel-entry-company {
  font-size: 8pt;
  color: #8fa0b4;
  margin-top: 0.5mm;
}

.brussel-entry-date {
  font-size: 7.5pt;
  color: #8fa0b4;
  white-space: nowrap;
  font-style: italic;
  flex-shrink: 0;
}

.brussel-entry-date-sm {
  font-size: 7pt;
  color: #8fa0b4;
  font-style: italic;
  margin-top: 0.5mm;
}

.brussel-body {
  font-size: 8.5pt;
  color: #445566;
  line-height: 1.55;
}

.brussel-two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8mm;
}

.brussel-skill {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2mm;
}

.brussel-skill-name {
  font-size: 8.5pt;
  color: #1e3a5f;
}

.brussel-skill-dots {
  display: flex;
  gap: 1.5mm;
}

.brussel-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  border: 1.5px solid #1e3a5f;
  display: inline-block;
}

.brussel-dot.filled {
  background: #1e3a5f;
}

.brussel-lang {
  display: flex;
  justify-content: space-between;
  font-size: 8.5pt;
  color: #1e3a5f;
  margin-bottom: 1.5mm;
}

.brussel-lang-level {
  color: #8fa0b4;
  font-style: italic;
}

.brussel-cert {
  margin-bottom: 2.5mm;
}

.brussel-footer {
  padding: 4mm 10mm;
  border-top: 1px solid #c0c8d4;
  font-size: 7.5pt;
  color: #8fa0b4;
  font-style: italic;
  text-align: center;
}

@media print {
  .brussel-cv {
    width: 100%;
    min-height: 100%;
  }
}
</style>
