<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script lang="ts">
import { configure } from "vee-validate";
import "vue3-carousel/dist/carousel.css";
import "vue-loading-skeleton/dist/style.css";
import "shepherd.js/dist/css/shepherd.css";
import "~/assets/scss/global.scss";

export default defineNuxtComponent({
  setup() {
    configure({
      validateOnChange: true,
      validateOnInput: true,
      validateOnBlur: true,
      validateOnModelUpdate: true,
    });
  },
  mounted() {
    const { initialize } = useHotjar();

    initialize();
  },
});
</script>
