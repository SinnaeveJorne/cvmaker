import { createPinia } from "pinia";

export default defineNuxtPlugin((nuxtApp) => {
  const existingPinia = (nuxtApp.vueApp as any)._context?.provides?.pinia;
  if (existingPinia) return;

  const pinia = createPinia();
  nuxtApp.vueApp.use(pinia);
});
