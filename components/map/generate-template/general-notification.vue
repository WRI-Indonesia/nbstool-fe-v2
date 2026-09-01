<script lang="ts">
export default defineNuxtComponent({
  props: {
    onClick: { type: Function as PropType<() => void> },
  },
});
</script>

<template>
  <div class="text-center all-center flex-column">
    <NbsIconMapUserCheck filled class="fs-1 mb-3" />
    <h5 class="mb-1">{{ $t("dataAnalyzer.generateDocumentSuccess.GDS1") }}</h5>
    <p class="fs-8 mb-3">
      {{ $t("dataAnalyzer.generateDocumentSuccess.GDS2") }}
    </p>
    <button
      class="btn btn-sm btn-outline-green-primary rounded-pill"
      @click="onClick"
    >
      {{ $t("dataAnalyzer.generateDocumentSuccess.GDS3") }}
    </button>
  </div>
</template>
