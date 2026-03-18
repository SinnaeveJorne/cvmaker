<template>
  <!-- ANTWERPEN TEMPLATE: Navy sidebar + gold accents -->
  <div class="antwerpen-cv" :class="{ mini: mini }">
    <!-- Sidebar -->
    <aside class="antwerpen-sidebar">
      <!-- Geometric accent -->
      <div class="antwerpen-diagonal" />

      <!-- Avatar / Photo -->
      <div class="antwerpen-avatar" :class="{ 'has-photo': showPhoto }">
        <div
          v-if="showPhoto"
          class="antwerpen-photo"
          :style="{ backgroundImage: `url(${cv.personalInfo.photo})` }"
        />
        <span v-else>{{ initials }}</span>
      </div>

      <!-- Name -->
      <h1 class="antwerpen-name">
        {{ cv.personalInfo.firstName }}<br /><span class="antwerpen-lastname">{{
          cv.personalInfo.lastName
        }}</span>
      </h1>

      <!-- Contact -->
      <div class="antwerpen-contact">
        <p v-if="cv.personalInfo.email">{{ cv.personalInfo.email }}</p>
        <p v-if="cv.personalInfo.phone">{{ cv.personalInfo.phone }}</p>
        <p v-if="cv.personalInfo.city">{{ cv.personalInfo.city }}</p>
        <p v-if="cv.personalInfo.linkedin">{{ cv.personalInfo.linkedin }}</p>
        <p v-if="cv.personalInfo.driverLicense">
          Rijbewijs: {{ cv.personalInfo.driverLicense }}
        </p>
      </div>

      <!-- Skills -->
      <div v-if="cv.skills.length > 0" class="antwerpen-section-side">
        <h2 class="antwerpen-section-title-side">Vaardigheden</h2>
        <div v-for="skill in cv.skills" :key="skill.id" class="antwerpen-skill">
          <span class="antwerpen-skill-name">{{ skill.name }}</span>
          <div class="antwerpen-skill-bar">
            <div
              class="antwerpen-skill-fill"
              :style="{ width: skillWidth(skill.level) }"
            />
          </div>
        </div>
      </div>

      <!-- Languages -->
      <div v-if="cv.languages.length > 0" class="antwerpen-section-side">
        <h2 class="antwerpen-section-title-side">Talen</h2>
        <div v-for="lang in cv.languages" :key="lang.id" class="antwerpen-lang">
          <span>{{ lang.language }}</span>
          <span class="antwerpen-lang-level">{{ lang.level }}</span>
        </div>
      </div>
    </aside>

    <!-- Main content -->
    <main class="antwerpen-main">
      <!-- Summary -->
      <section v-if="cv.summary" class="antwerpen-section">
        <h2 class="antwerpen-section-title">Profiel</h2>
        <p class="antwerpen-body">{{ cv.summary }}</p>
      </section>

      <!-- Work Experience -->
      <section v-if="cv.workExperience.length > 0" class="antwerpen-section">
        <h2 class="antwerpen-section-title">Werkervaring</h2>
        <div
          v-for="job in cv.workExperience"
          :key="job.id"
          class="antwerpen-entry"
        >
          <div class="antwerpen-entry-header">
            <div>
              <p class="antwerpen-entry-title">{{ job.position }}</p>
              <p class="antwerpen-entry-sub">
                {{ job.company
                }}<span v-if="job.location"> · {{ job.location }}</span>
              </p>
            </div>
            <span class="antwerpen-entry-date"
              >{{ job.startDate }} –
              {{ job.current ? "heden" : job.endDate }}</span
            >
          </div>
          <p v-if="job.description" class="antwerpen-body mt-1">
            {{ job.description }}
          </p>
        </div>
      </section>

      <!-- Education -->
      <section v-if="cv.education.length > 0" class="antwerpen-section">
        <h2 class="antwerpen-section-title">Opleiding</h2>
        <div v-for="edu in cv.education" :key="edu.id" class="antwerpen-entry">
          <div class="antwerpen-entry-header">
            <div>
              <p class="antwerpen-entry-title">
                {{ edu.degree }} {{ edu.fieldOfStudy }}
              </p>
              <p class="antwerpen-entry-sub">
                {{ edu.institution
                }}<span v-if="edu.location"> · {{ edu.location }}</span>
              </p>
            </div>
            <span class="antwerpen-entry-date"
              >{{ edu.startDate }} –
              {{ edu.current ? "heden" : edu.endDate }}</span
            >
          </div>
        </div>
      </section>

      <!-- Certificates -->
      <section v-if="cv.certificates.length > 0" class="antwerpen-section">
        <h2 class="antwerpen-section-title">Certificaten</h2>
        <div
          v-for="cert in cv.certificates"
          :key="cert.id"
          class="antwerpen-entry"
        >
          <p class="antwerpen-entry-title">{{ cert.name }}</p>
          <p class="antwerpen-entry-sub">
            {{ cert.issuer }}<span v-if="cert.date"> · {{ cert.date }}</span>
          </p>
        </div>
      </section>

      <!-- Hobbies -->
      <section v-if="cv.hobbies.length > 0" class="antwerpen-section">
        <h2 class="antwerpen-section-title">Interesses</h2>
        <div class="antwerpen-hobbies">
          <span
            v-for="h in cv.hobbies"
            :key="h.id"
            class="antwerpen-hobby-tag"
            >{{ h.name }}</span
          >
        </div>
      </section>

      <!-- References -->
      <p class="antwerpen-references">{{ cv.references }}</p>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useCvStore } from "~/stores/cvStore";
import type { SkillLevel } from "~/types/cv.types";

const props = defineProps<{ mini?: boolean }>();
const cvStore = useCvStore();
const cv = computed(() => cvStore.cvData);

const initials = computed(() => {
  const f = cv.value.personalInfo.firstName?.[0] ?? "";
  const l = cv.value.personalInfo.lastName?.[0] ?? "";
  return (f + l).toUpperCase() || "CV";
});

const showPhoto = computed(
  () => cv.value.personalInfo.showPhoto && !!cv.value.personalInfo.photo,
);

function skillWidth(level: SkillLevel) {
  return {
    beginner: "25%",
    intermediate: "50%",
    advanced: "75%",
    expert: "100%",
  }[level];
}
</script>

<style scoped>
.antwerpen-cv {
  display: flex;
  width: 210mm;
  min-height: 297mm;
  background: #fff;
  font-family: "Inter", sans-serif;
  font-size: 9pt;
  color: #1a1a2e;
  position: relative;
}

.antwerpen-cv.mini {
  width: 100%;
  min-height: 100%;
  transform-origin: top left;
  font-size: 6pt;
}

.antwerpen-sidebar {
  width: 68mm;
  min-height: 297mm;
  background: #0a1628;
  padding: 10mm 6mm;
  display: flex;
  flex-direction: column;
  gap: 5mm;
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
}

.antwerpen-diagonal {
  position: absolute;
  top: 0;
  right: 0;
  width: 0;
  height: 0;
  border-top: 24mm solid #ffd700;
  border-left: 24mm solid transparent;
  opacity: 0.8;
}

.antwerpen-avatar {
  width: 20mm;
  height: 20mm;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  background: linear-gradient(135deg, #ffd700, #ffa500);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18pt;
  font-weight: 800;
  color: #0a1628;
  font-family: "Space Grotesk", sans-serif;
  margin: 4mm auto 0;
  border: 2px solid rgba(255, 215, 0, 0.3);
  overflow: hidden;
}

.antwerpen-avatar.has-photo {
  padding: 0;
  background: transparent;
}

.antwerpen-photo {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.antwerpen-name {
  color: #ffffff;
  font-family: "Space Grotesk", sans-serif;
  font-size: 14pt;
  font-weight: 700;
  line-height: 1.2;
  text-align: center;
}

.antwerpen-lastname {
  color: #ffd700;
}

.antwerpen-contact {
  border-top: 1px solid rgba(255, 215, 0, 0.3);
  padding-top: 4mm;
  display: flex;
  flex-direction: column;
  gap: 2mm;
}

.antwerpen-contact p {
  color: rgba(255, 255, 255, 0.75);
  font-size: 7.5pt;
  word-break: break-word;
}

.antwerpen-section-side {
  border-top: 1px solid rgba(255, 215, 0, 0.2);
  padding-top: 4mm;
}

.antwerpen-section-title-side {
  color: #ffd700;
  font-family: "Space Grotesk", sans-serif;
  font-size: 8pt;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 3mm;
}

.antwerpen-skill {
  margin-bottom: 2mm;
}

.antwerpen-skill-name {
  color: rgba(255, 255, 255, 0.85);
  font-size: 7.5pt;
  display: block;
  margin-bottom: 1mm;
}

.antwerpen-skill-bar {
  height: 2px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 2px;
  overflow: hidden;
}

.antwerpen-skill-fill {
  height: 100%;
  background: linear-gradient(90deg, #ffd700, #ffa500);
  border-radius: 2px;
  transition: width 0.5s ease;
}

.antwerpen-lang {
  display: flex;
  justify-content: space-between;
  color: rgba(255, 255, 255, 0.8);
  font-size: 7.5pt;
  margin-bottom: 1.5mm;
}

.antwerpen-lang-level {
  color: #ffd700;
  font-style: italic;
}

/* Main content */
.antwerpen-main {
  flex: 1;
  padding: 10mm 8mm;
  display: flex;
  flex-direction: column;
  gap: 0;
  overflow: hidden;
}

.antwerpen-section {
  margin-bottom: 6mm;
}

.antwerpen-section-title {
  font-family: "Space Grotesk", sans-serif;
  font-size: 10pt;
  font-weight: 700;
  color: #0a1628;
  text-transform: uppercase;
  letter-spacing: 1px;
  border-bottom: 2px solid #ffd700;
  padding-bottom: 1.5mm;
  margin-bottom: 3mm;
}

.antwerpen-entry {
  margin-bottom: 3.5mm;
}

.antwerpen-entry-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 4mm;
}

.antwerpen-entry-title {
  font-weight: 600;
  font-size: 9pt;
  color: #0a1628;
}

.antwerpen-entry-sub {
  font-size: 8pt;
  color: #555;
  margin-top: 0.5mm;
}

.antwerpen-entry-date {
  font-size: 7.5pt;
  color: #888;
  white-space: nowrap;
  flex-shrink: 0;
  font-style: italic;
}

.antwerpen-body {
  font-size: 8.5pt;
  color: #444;
  line-height: 1.5;
}

.antwerpen-hobbies {
  display: flex;
  flex-wrap: wrap;
  gap: 2mm;
}

.antwerpen-hobby-tag {
  background: #f0f4ff;
  color: #2e3fed;
  font-size: 7.5pt;
  padding: 1mm 3mm;
  border-radius: 20px;
  border: 1px solid #bfcfff;
}

.antwerpen-references {
  margin-top: auto;
  font-size: 7.5pt;
  color: #aaa;
  font-style: italic;
  border-top: 1px solid #eee;
  padding-top: 3mm;
}

@media print {
  .antwerpen-cv {
    width: 100%;
    min-height: 100%;
  }
}
</style>
