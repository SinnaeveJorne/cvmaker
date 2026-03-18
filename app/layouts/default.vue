<template>
  <div class="min-h-screen flex flex-col">
    <!-- Navbar -->
    <header
      class="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-white/10"
    >
      <nav
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
      >
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2 group">
          <div
            class="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-600 to-brand-400 flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:scale-110 transition-transform duration-200"
          >
            <svg
              class="w-4 h-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2.5"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
              />
            </svg>
          </div>
          <span
            class="font-bold text-lg font-space text-slate-800 dark:text-white"
            >CV<span class="text-brand-600">Maker</span></span
          >
        </NuxtLink>

        <!-- Steps indicator (only when workflow is active) -->
        <div v-if="showSteps" class="hidden md:flex items-center gap-1">
          <template v-for="(step, index) in steps" :key="step.path">
            <NuxtLink
              :to="step.path"
              class="step-indicator group"
              :class="{ 'pointer-events-none': !step.accessible }"
            >
              <div
                class="step-dot"
                :class="{
                  active: currentStep === index,
                  completed: currentStep > index,
                  pending: currentStep < index,
                }"
              >
                <span v-if="currentStep > index">✓</span>
                <span v-else>{{ index + 1 }}</span>
              </div>
              <span
                class="text-xs text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors hidden lg:block"
                >{{ step.label }}</span
              >
            </NuxtLink>
            <div
              v-if="index < steps.length - 1"
              class="w-8 h-px bg-slate-200 dark:bg-slate-700"
            />
          </template>
        </div>

        <!-- Right side -->
        <div class="flex items-center gap-3">
          <!-- Dark mode toggle -->
          <button
            id="toggle-dark-mode"
            class="btn-ghost p-2 rounded-lg"
            aria-label="Donkere modus aan/uit"
            @click="toggleDark"
          >
            <svg
              v-if="isDark"
              class="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
              />
            </svg>
            <svg
              v-else
              class="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
              />
            </svg>
          </button>

          <NuxtLink
            v-if="!showSteps"
            to="/upload"
            id="cta-nav-btn"
            class="btn-primary hidden sm:flex text-sm px-4 py-2"
          >
            <svg
              class="w-4 h-4"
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
            CV Uploaden
          </NuxtLink>
        </div>
      </nav>

      <!-- Progress bar -->
      <div v-if="showSteps" class="progress-bar rounded-none">
        <div class="progress-bar-fill" :style="{ width: progressWidth }" />
      </div>
    </header>

    <!-- Page content -->
    <main class="flex-1">
      <NuxtPage />
    </main>

    <!-- Footer -->
    <footer class="border-t border-slate-200 dark:border-slate-800 py-8 mt-16">
      <div
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-500"
      >
        <div class="flex items-center gap-2">
          <div
            class="w-5 h-5 rounded bg-brand-600 flex items-center justify-center"
          >
            <svg
              class="w-3 h-3 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path
                fill-rule="evenodd"
                d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
          <span
            >CVMaker © 2025 — Voor Belgische & Nederlandse sollicitanten</span
          >
        </div>
        <span>Open-source CV maker</span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const colorMode = useColorMode();

const isDark = computed(() => colorMode.value === "dark");

function toggleDark() {
  colorMode.preference = isDark.value ? "light" : "dark";
}

const steps = [
  { label: "Uploaden", path: "/upload", accessible: true },
  { label: "Bewerken", path: "/editor", accessible: true },
  { label: "Sjabloon", path: "/templates", accessible: true },
  { label: "Voorbeeld", path: "/preview", accessible: true },
  { label: "Downloaden", path: "/download", accessible: true },
];

const workflowPaths = steps.map((s) => s.path);
const showSteps = computed(() => workflowPaths.includes(route.path));
const currentStep = computed(() => workflowPaths.indexOf(route.path));
const progressWidth = computed(() => {
  const idx = currentStep.value;
  if (idx < 0) return "0%";
  return `${((idx + 1) / steps.length) * 100}%`;
});
</script>
