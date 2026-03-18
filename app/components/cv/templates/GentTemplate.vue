<template>
  <!-- GENT TEMPLATE: Editorial magazine style, earth tones -->
  <div class="gent-cv" :class="{ mini: mini }">
    <!-- Full-bleed header -->
    <header class="gent-header">
      <div class="gent-header-noise" />
      <div class="gent-header-content">
        <div class="gent-header-left">
          <div
            v-if="showPhoto"
            class="gent-photo"
            :style="{ backgroundImage: `url(${cv.personalInfo.photo})` }"
          />
          <div>
            <h1 class="gent-name">{{ cv.personalInfo.firstName }}</h1>
            <h1 class="gent-name gent-lastname">
              {{ cv.personalInfo.lastName }}
            </h1>
          </div>
        </div>
        <div class="gent-header-contact">
          <span v-if="cv.personalInfo.email">{{ cv.personalInfo.email }}</span>
          <span v-if="cv.personalInfo.phone">{{ cv.personalInfo.phone }}</span>
          <span v-if="cv.personalInfo.city">{{ cv.personalInfo.city }}</span>
          <span v-if="cv.personalInfo.linkedin">{{
            cv.personalInfo.linkedin
          }}</span>
        </div>
      </div>
      <!-- Decorative bar -->
      <div class="gent-accent-bar" />
    </header>

    <!-- Body: two columns -->
    <div class="gent-body">
      <!-- Left column -->
      <div class="gent-col-left">
        <!-- Summary -->
        <section v-if="cv.summary" class="gent-section">
          <h2 class="gent-section-title">Profiel</h2>
          <p class="gent-body-text">{{ cv.summary }}</p>
        </section>

        <!-- Work Experience -->
        <section v-if="cv.workExperience.length > 0" class="gent-section">
          <h2 class="gent-section-title">Werkervaring</h2>
          <div
            v-for="job in cv.workExperience"
            :key="job.id"
            class="gent-entry"
          >
            <p class="gent-entry-date">
              {{ job.startDate }} – {{ job.current ? "heden" : job.endDate }}
            </p>
            <p class="gent-entry-title">{{ job.position }}</p>
            <p class="gent-entry-sub">
              {{ job.company
              }}<span v-if="job.location"> · {{ job.location }}</span>
            </p>
            <p v-if="job.description" class="gent-body-text mt-1">
              {{ job.description }}
            </p>
          </div>
        </section>

        <!-- Education -->
        <section v-if="cv.education.length > 0" class="gent-section">
          <h2 class="gent-section-title">Opleiding</h2>
          <div v-for="edu in cv.education" :key="edu.id" class="gent-entry">
            <p class="gent-entry-date">
              {{ edu.startDate }} – {{ edu.current ? "heden" : edu.endDate }}
            </p>
            <p class="gent-entry-title">
              {{ edu.degree }} {{ edu.fieldOfStudy }}
            </p>
            <p class="gent-entry-sub">{{ edu.institution }}</p>
          </div>
        </section>
      </div>

      <!-- Right column -->
      <div class="gent-col-right">
        <!-- Skills -->
        <section v-if="cv.skills.length > 0" class="gent-section">
          <h2 class="gent-section-title">Vaardigheden</h2>
          <div class="gent-tags">
            <span v-for="skill in cv.skills" :key="skill.id" class="gent-tag">{{
              skill.name
            }}</span>
          </div>
        </section>

        <!-- Languages -->
        <section v-if="cv.languages.length > 0" class="gent-section">
          <h2 class="gent-section-title">Talen</h2>
          <div v-for="lang in cv.languages" :key="lang.id" class="gent-lang">
            <span class="gent-lang-name">{{ lang.language }}</span>
            <span class="gent-lang-level">{{ lang.level }}</span>
          </div>
        </section>

        <!-- Certificates -->
        <section v-if="cv.certificates.length > 0" class="gent-section">
          <h2 class="gent-section-title">Certificaten</h2>
          <div
            v-for="cert in cv.certificates"
            :key="cert.id"
            class="gent-entry"
          >
            <p class="gent-entry-title">{{ cert.name }}</p>
            <p class="gent-entry-sub">
              {{ cert.issuer }}<span v-if="cert.date"> · {{ cert.date }}</span>
            </p>
          </div>
        </section>

        <!-- Hobbies -->
        <section v-if="cv.hobbies.length > 0" class="gent-section">
          <h2 class="gent-section-title">Interesses</h2>
          <div class="gent-tags">
            <span v-for="h in cv.hobbies" :key="h.id" class="gent-tag">{{
              h.name
            }}</span>
          </div>
        </section>
      </div>
    </div>

    <!-- Footer -->
    <footer class="gent-footer">
      <p>{{ cv.references }}</p>
    </footer>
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
.gent-cv {
  width: 210mm;
  min-height: 297mm;
  background: #faf6f0;
  font-family: "Inter", sans-serif;
  font-size: 9pt;
  color: #2c1810;
  display: flex;
  flex-direction: column;
}

.gent-cv.mini {
  width: 100%;
  min-height: 100%;
  font-size: 6pt;
}

.gent-header {
  background: #c47b5a;
  position: relative;
  padding: 10mm 10mm 8mm;
  overflow: hidden;
}

.gent-header-noise {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E");
  opacity: 0.5;
}

.gent-header-content {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 8mm;
}

.gent-header-left {
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 6mm;
}

.gent-photo {
  width: 22mm;
  height: 22mm;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid rgba(255, 248, 240, 0.7);
  flex-shrink: 0;
}

.gent-photo {
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.gent-name {
  font-family: "Playfair Display", serif;
  font-size: 32pt;
  font-weight: 800;
  color: #fff8f0;
  line-height: 1;
  display: block;
}

.gent-lastname {
  color: #2c1810;
  -webkit-text-stroke: 1px #2c1810;
}

.gent-header-contact {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 1.5mm;
}

.gent-header-contact span {
  font-size: 7.5pt;
  color: rgba(255, 248, 240, 0.85);
}

.gent-accent-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #2c1810, #6b3a2a, #c47b5a, #e8a98a);
}

.gent-body {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 72mm;
  gap: 0;
  padding: 8mm 8mm;
  gap: 8mm;
}

.gent-col-left {
  flex: 1;
}
.gent-col-right {
  width: 64mm;
}

.gent-section {
  margin-bottom: 6mm;
}

.gent-section-title {
  font-family: "Playfair Display", serif;
  font-size: 11pt;
  font-weight: 700;
  color: #c47b5a;
  margin-bottom: 3mm;
  border-bottom: 1px solid #e8d5c8;
  padding-bottom: 1.5mm;
}

.gent-entry {
  margin-bottom: 4mm;
}

.gent-entry-date {
  font-size: 7pt;
  color: #c47b5a;
  font-style: italic;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 0.5mm;
}

.gent-entry-title {
  font-weight: 600;
  font-size: 9pt;
  color: #2c1810;
}

.gent-entry-sub {
  font-size: 8pt;
  color: #6b3a2a;
  margin-top: 0.5mm;
}

.gent-body-text {
  font-size: 8.5pt;
  color: #4a3028;
  line-height: 1.55;
}

.gent-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 2mm;
}

.gent-tag {
  background: #e8d5c8;
  color: #6b3a2a;
  font-size: 7.5pt;
  padding: 1mm 3mm;
  border-radius: 20px;
}

.gent-lang {
  display: flex;
  justify-content: space-between;
  font-size: 8.5pt;
  color: #4a3028;
  margin-bottom: 1.5mm;
}

.gent-lang-name {
  font-weight: 600;
}
.gent-lang-level {
  color: #c47b5a;
  font-style: italic;
}

.gent-footer {
  padding: 4mm 10mm;
  border-top: 1px solid #e8d5c8;
  font-size: 7.5pt;
  color: #b89080;
  font-style: italic;
  text-align: center;
}

@media print {
  .gent-cv {
    width: 100%;
    min-height: 100%;
  }
}
</style>
