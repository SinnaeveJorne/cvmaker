<template>
  <div
    id="file-dropzone"
    class="relative border-2 border-dashed rounded-3xl p-10 text-center transition-all duration-300 cursor-pointer group"
    :class="[
      isDragging
        ? 'border-brand-500 bg-brand-50/60 dark:bg-brand-950/40 scale-[1.01]'
        : 'border-slate-200 dark:border-slate-700 hover:border-brand-400 dark:hover:border-brand-600 bg-slate-50/50 dark:bg-slate-900/50',
    ]"
    @dragover.prevent="isDragging = true"
    @dragleave="isDragging = false"
    @drop.prevent="onDrop"
    @click="openFilePicker"
  >
    <input
      ref="fileInputRef"
      type="file"
      accept=".pdf,.docx,.csv"
      class="hidden"
      @change="onFileChange"
    />

    <!-- Upload icon -->
    <div
      class="mx-auto mb-5 w-20 h-20 rounded-3xl flex items-center justify-center transition-all duration-300"
      :class="
        isDragging
          ? 'bg-brand-100 dark:bg-brand-900 scale-110'
          : 'bg-slate-100 dark:bg-slate-800 group-hover:bg-brand-50 dark:group-hover:bg-brand-950'
      "
    >
      <svg
        class="w-10 h-10 transition-colors duration-300"
        :class="
          isDragging
            ? 'text-brand-600'
            : 'text-slate-400 group-hover:text-brand-500'
        "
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
    </div>

    <p
      class="font-space text-xl font-bold text-slate-700 dark:text-slate-200 mb-2"
    >
      {{ isDragging ? "Laat los om te uploaden" : "Sleep uw CV hier naartoe" }}
    </p>
    <p class="text-slate-500 dark:text-slate-400 mb-4">
      of
      <span
        class="text-brand-600 dark:text-brand-400 font-medium underline-offset-2 hover:underline"
        >klik om te bladeren</span
      >
    </p>

    <div
      class="flex items-center justify-center gap-3 text-sm text-slate-400 dark:text-slate-500"
    >
      <span
        class="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800"
      >
        <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
          <path
            d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
          />
        </svg>
        .PDF
      </span>
      <span
        class="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800"
      >
        <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
          <path
            d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
          />
        </svg>
        .DOCX
      </span>
      <span
        class="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800"
      >
        <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
          <path
            d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
          />
        </svg>
        .CSV
      </span>
      <span>Max 10 MB</span>
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  fileSelected: [file: File];
}>();

const isDragging = ref(false);
const fileInputRef = ref<HTMLInputElement | null>(null);

function openFilePicker() {
  fileInputRef.value?.click();
}

function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement;
  if (input.files?.[0]) {
    processFile(input.files[0]);
  }
}

function onDrop(event: DragEvent) {
  isDragging.value = false;
  const file = event.dataTransfer?.files?.[0];
  if (file) processFile(file);
}

function processFile(file: File) {
  const ext = file.name.split(".").pop()?.toLowerCase();
  if (!["pdf", "docx", "csv"].includes(ext ?? "")) {
    alert("Gebruik een .pdf, .docx of .csv bestand");
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    alert("Bestand is te groot. Maximum 10 MB.");
    return;
  }
  emit("fileSelected", file);
}
</script>
