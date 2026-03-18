<template>
  <div>
    <!-- Hero Section -->
    <section class="relative overflow-hidden min-h-[90vh] flex items-center">
      <!-- Gradient background -->
      <div
        class="absolute inset-0 bg-gradient-to-br from-brand-950 via-brand-900 to-slate-900"
      />
      <!-- Geometric blobs -->
      <div
        class="absolute top-20 right-10 w-72 h-72 bg-brand-500/20 rounded-full blur-3xl animate-float"
      />
      <div
        class="absolute bottom-20 left-10 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-float"
        style="animation-delay: -3s"
      />
      <div
        class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-600/10 rounded-full blur-3xl"
      />

      <!-- Grid pattern -->
      <div
        class="absolute inset-0"
        style="
          background-image: radial-gradient(
            rgba(255, 255, 255, 0.05) 1px,
            transparent 1px
          );
          background-size: 30px 30px;
        "
      />

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <!-- Left: Hero text -->
          <div class="animate-slide-up">
            <div
              class="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur rounded-full border border-white/20 text-white/80 text-sm mb-6"
            >
              <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Geen account nodig
            </div>

            <h1
              class="font-space text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.08] mb-6"
            >
              Jouw
              <span
                class="block bg-gradient-to-r from-accent-400 to-accent-300 bg-clip-text text-transparent"
                >Professioneel CV</span
              >
              in minuten
            </h1>

            <p
              class="text-lg sm:text-xl text-white/70 mb-8 leading-relaxed max-w-xl"
            >
              Upload je bestaand CV, vul je gegevens aan in de editor en kies
              een prachtig template. Klaar voor de Belgische & Nederlandse
              arbeidsmarkt.
            </p>

            <div class="flex flex-col sm:flex-row gap-4">
              <NuxtLink
                to="/upload"
                id="cta-hero-upload"
                class="btn-primary text-base px-8 py-4"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                  />
                </svg>
                CV Uploaden — Gratis
              </NuxtLink>
              <a
                href="#how-it-works"
                id="cta-how-it-works"
                class="btn-secondary text-base px-8 py-4 bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                Hoe werkt het?
              </a>
            </div>

            <!-- Trust badges -->
            <div
              class="flex flex-wrap items-center gap-6 mt-10 text-white/50 text-sm"
            >
              <span class="flex items-center gap-1.5">
                <svg
                  class="w-4 h-4 text-green-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
                .PDF & .DOCX upload
              </span>
              <span class="flex items-center gap-1.5">
                <svg
                  class="w-4 h-4 text-green-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
                4 Professionele templates
              </span>
              <span class="flex items-center gap-1.5">
                <svg
                  class="w-4 h-4 text-green-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
                Belgische CV-norm
              </span>
            </div>
          </div>

          <!-- Right: CV mockup preview -->
          <div class="hidden lg:block relative animate-fade-in">
            <div class="relative w-full max-w-md mx-auto">
              <!-- Floating card 1 -->
              <div
                class="glass-card bg-white/10 border-white/20 p-6 rounded-2xl backdrop-blur-xl shadow-2xl transform rotate-2 hover:rotate-1 transition-transform duration-300"
              >
                <div class="flex items-start gap-4 mb-4">
                  <div
                    class="w-14 h-14 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold text-xl font-space flex-shrink-0"
                  >
                    JD
                  </div>
                  <div>
                    <div class="h-5 bg-white/40 rounded-lg w-32 mb-2" />
                    <div class="h-3 bg-white/20 rounded w-24 mb-1.5" />
                    <div class="h-3 bg-white/20 rounded w-28" />
                  </div>
                </div>
                <div class="space-y-2">
                  <div class="h-2 bg-white/20 rounded w-full" />
                  <div class="h-2 bg-white/20 rounded w-5/6" />
                  <div class="h-2 bg-white/20 rounded w-4/6" />
                </div>
                <div class="mt-4 flex gap-2">
                  <div
                    class="px-3 py-1 bg-brand-500/30 rounded-full text-white/70 text-xs"
                  >
                    JavaScript
                  </div>
                  <div
                    class="px-3 py-1 bg-accent-500/30 rounded-full text-white/70 text-xs"
                  >
                    Vue.js
                  </div>
                  <div
                    class="px-3 py-1 bg-white/10 rounded-full text-white/70 text-xs"
                  >
                    TypeScript
                  </div>
                </div>
              </div>

              <!-- Progress badge -->
              <div
                class="absolute -top-4 -right-4 bg-gradient-to-br from-accent-500 to-accent-600 text-white rounded-2xl p-4 shadow-xl shadow-accent-500/30 animate-float"
              >
                <div class="text-xs font-semibold mb-1 opacity-80">
                  Snel klaar
                </div>
                <div class="text-2xl font-bold font-space">3</div>
                <div class="text-xs opacity-70">stappen</div>
              </div>

              <!-- Template selector floating -->
              <div
                class="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-2xl border border-slate-100 dark:border-slate-700 animate-float"
                style="animation-delay: -2s"
              >
                <div class="text-xs text-slate-500 font-medium mb-2">
                  Kies template
                </div>
                <div class="flex gap-2">
                  <div
                    class="w-8 h-10 rounded-lg"
                    style="background: #0a1628"
                  />
                  <div
                    class="w-8 h-10 rounded-lg"
                    style="background: #c47b5a"
                  />
                  <div
                    class="w-8 h-10 rounded-lg"
                    style="background: #1e3a5f"
                  />
                  <div
                    class="w-8 h-10 rounded-lg"
                    style="background: #1a1a2e"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- How it works -->
    <section id="how-it-works" class="py-24 bg-white dark:bg-slate-950">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <span
            class="inline-block px-4 py-1.5 bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 text-sm font-semibold rounded-full mb-4"
            >Hoe het werkt</span
          >
          <h2
            class="font-space text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4"
          >
            3 stappen naar uw perfecte CV
          </h2>
          <p
            class="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
          >
            Van oud CV naar professioneel resultaat — in minder dan 5 minuten
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8 relative">
          <!-- Connecting line -->
          <div
            class="hidden md:block absolute top-16 left-1/4 right-1/4 h-px bg-gradient-to-r from-brand-200 via-accent-300 to-brand-200 dark:from-brand-900 dark:via-accent-900 dark:to-brand-900"
          />

          <!-- Step 1 -->
          <div class="text-center group">
            <div
              class="relative inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-brand-500 to-brand-600 rounded-2xl shadow-xl shadow-brand-500/30 mb-6 group-hover:scale-110 transition-transform duration-300 mx-auto"
            >
              <svg
                class="w-8 h-8 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                />
              </svg>
              <div
                class="absolute -top-2 -right-2 w-6 h-6 bg-white dark:bg-slate-900 rounded-full border-2 border-brand-500 text-brand-600 text-xs font-bold flex items-center justify-center"
              >
                1
              </div>
            </div>
            <h3
              class="font-space text-xl font-bold text-slate-900 dark:text-white mb-3"
            >
              Upload uw CV
            </h3>
            <p class="text-slate-600 dark:text-slate-400 leading-relaxed">
              Sleep uw bestaand CV (.pdf of .docx) naar de uploadzone. We lezen
              het bestand in zodat u vlot kunt starten.
            </p>
          </div>

          <!-- Step 2 -->
          <div class="text-center group">
            <div
              class="relative inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl shadow-xl shadow-accent-500/30 mb-6 group-hover:scale-110 transition-transform duration-300 mx-auto"
            >
              <svg
                class="w-8 h-8 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1 1 .03 2.7-1.388 2.43A23.847 23.847 0 0012 18a23.847 23.847 0 00-4.814.732c-1.42.27-2.388-1.43-1.388-2.43z"
                />
              </svg>
              <div
                class="absolute -top-2 -right-2 w-6 h-6 bg-white dark:bg-slate-900 rounded-full border-2 border-accent-500 text-accent-600 text-xs font-bold flex items-center justify-center"
              >
                2
              </div>
            </div>
            <h3
              class="font-space text-xl font-bold text-slate-900 dark:text-white mb-3"
            >
              Vul uw gegevens in
            </h3>
            <p class="text-slate-600 dark:text-slate-400 leading-relaxed">
              Vul uw gegevens in een overzichtelijk formulier in en pas alles
              aan volgens de Belgische CV-norm.
            </p>
          </div>

          <!-- Step 3 -->
          <div class="text-center group">
            <div
              class="relative inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-xl shadow-green-500/30 mb-6 group-hover:scale-110 transition-transform duration-300 mx-auto"
            >
              <svg
                class="w-8 h-8 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="1.5"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
                />
              </svg>
              <div
                class="absolute -top-2 -right-2 w-6 h-6 bg-white dark:bg-slate-900 rounded-full border-2 border-green-500 text-green-600 text-xs font-bold flex items-center justify-center"
              >
                3
              </div>
            </div>
            <h3
              class="font-space text-xl font-bold text-slate-900 dark:text-white mb-3"
            >
              Kies template & download
            </h3>
            <p class="text-slate-600 dark:text-slate-400 leading-relaxed">
              Kies één van de 4 prachtige Belgische templates en download uw
              nieuwe CV als PDF of Word-document.
            </p>
          </div>
        </div>

        <div class="text-center mt-12">
          <NuxtLink
            to="/upload"
            id="cta-start-now"
            class="btn-primary text-base px-10 py-4"
          >
            Nu beginnen →
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Templates preview section -->
    <section class="py-24 bg-slate-50 dark:bg-slate-900">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <span
            class="inline-block px-4 py-1.5 bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 text-sm font-semibold rounded-full mb-4"
            >Templates</span
          >
          <h2
            class="font-space text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4"
          >
            4 Belgische ontwerpen
          </h2>
          <p class="text-lg text-slate-600 dark:text-slate-400">
            Elk template ontworpen voor de Belgische arbeidsmarkt
          </p>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="template in templates"
            :key="template.id"
            class="group cursor-pointer"
            @click="goToTemplates"
          >
            <div
              class="relative h-64 rounded-2xl overflow-hidden shadow-lg group-hover:shadow-2xl group-hover:scale-[1.02] transition-all duration-300 mb-4"
              :style="{ background: template.bg }"
            >
              <!-- Mock CV layout -->
              <div
                class="absolute inset-0 p-4 flex flex-col"
                :class="template.layoutClass"
              >
                <div
                  v-if="template.sidebar"
                  class="w-1/3 h-full"
                  :style="{ background: template.sidebarBg }"
                />
                <div class="flex-1 p-3 space-y-2">
                  <div
                    class="h-4 rounded opacity-60"
                    :style="{ background: template.accent, width: '60%' }"
                  />
                  <div class="h-2 rounded opacity-30 bg-current w-4/5" />
                  <div class="h-2 rounded opacity-20 bg-current w-3/5" />
                  <div class="mt-3 h-2 rounded opacity-40 bg-current w-2/5" />
                  <div class="h-1 rounded opacity-20 bg-current w-full" />
                  <div class="h-1 rounded opacity-20 bg-current w-5/6" />
                </div>
              </div>
              <div
                class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100"
              >
                <span
                  class="bg-white text-slate-800 text-sm font-semibold px-4 py-2 rounded-full shadow-lg"
                  >Bekijken</span
                >
              </div>
            </div>
            <h3 class="font-space font-bold text-slate-800 dark:text-white">
              {{ template.name }}
            </h3>
            <p class="text-sm text-slate-500 dark:text-slate-400">
              {{ template.tagline }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Banner -->
    <section
      class="py-20 bg-gradient-to-r from-brand-600 to-brand-700 relative overflow-hidden"
    >
      <div
        class="absolute inset-0"
        style="
          background-image: radial-gradient(
            rgba(255, 255, 255, 0.08) 1px,
            transparent 1px
          );
          background-size: 24px 24px;
        "
      />
      <div class="relative max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-space text-4xl sm:text-5xl font-bold text-white mb-4">
          Klaar om te beginnen?
        </h2>
        <p class="text-white/70 text-lg mb-8">
          Uw professioneel CV is slechts een paar klikken verwijderd.
        </p>
        <NuxtLink
          to="/upload"
          id="cta-bottom"
          class="inline-flex items-center gap-2 px-10 py-4 bg-white text-brand-700 font-bold rounded-xl shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-200 text-base"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
            />
          </svg>
          CV Uploaden — Gratis
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: "CV Maker – Professioneel Belgisch CV in minuten",
});

const router = useRouter();

function goToTemplates() {
  router.push("/templates");
}

const templates = [
  {
    id: "antwerpen",
    name: "Antwerpen",
    tagline: "Modern Belgisch — Marine sidebar",
    bg: "#0a1628",
    accent: "#FFD700",
    sidebar: true,
    sidebarBg: "rgba(255,215,0,0.15)",
    layoutClass: "flex-row gap-0",
  },
  {
    id: "gent",
    name: "Gent",
    tagline: "Editoriaal — Aardse tinten",
    bg: "#f5ede4",
    accent: "#c47b5a",
    sidebar: false,
    sidebarBg: "",
    layoutClass: "flex-col",
  },
  {
    id: "brussel",
    name: "Brussel",
    tagline: "Corporate — Marine & zilver",
    bg: "#f0f4f8",
    accent: "#1e3a5f",
    sidebar: false,
    sidebarBg: "",
    layoutClass: "flex-col",
  },
  {
    id: "leuven",
    name: "Leuven",
    tagline: "Creatief — Donker & neon",
    bg: "#1a1a2e",
    accent: "#39ff14",
    sidebar: false,
    sidebarBg: "",
    layoutClass: "flex-col",
  },
];
</script>
