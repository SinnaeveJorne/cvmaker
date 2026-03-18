<template>
  <div class="cv-preview-wrapper" :class="{ 'print-mode': printMode }">
    <div class="cv-preview-scale-container" :style="scaleStyle">
      <component :is="activeTemplate" />
    </div>
  </div>
</template>

<script setup lang="ts">
import AntwerpenTemplate from "~/components/cv/templates/AntwerpenTemplate.vue";
import BrusselTemplate from "~/components/cv/templates/BrusselTemplate.vue";
import GentTemplate from "~/components/cv/templates/GentTemplate.vue";
import LeuvenTemplate from "~/components/cv/templates/LeuvenTemplate.vue";
import type { TemplateId } from "~/types/cv.types";

const props = defineProps<{
  template: TemplateId;
  printMode?: boolean;
  scale?: number;
}>();

const templates = {
  antwerpen: AntwerpenTemplate,
  gent: GentTemplate,
  brussel: BrusselTemplate,
  leuven: LeuvenTemplate,
} as const;

const activeTemplate = computed(() => templates[props.template]);

const scaleStyle = computed(() => {
  if (props.printMode || !props.scale) return {};
  return {
    transform: `scale(${props.scale})`,
    transformOrigin: "top center",
  };
});
</script>

<style scoped>
.cv-preview-wrapper {
  overflow: hidden;
  display: flex;
  justify-content: center;
}

.cv-preview-scale-container {
  transform-origin: top center;
}

.print-mode .cv-preview-scale-container {
  transform: none !important;
}

@media print {
  .cv-preview-wrapper {
    overflow: visible;
  }
}
</style>
