<script lang="ts">
export default defineNuxtComponent({});
</script>

<template>
  <div class="d-flex gap-3 py-2 px-3 align-items-center">
    <NbsIconMapDrawPolygon class="draw-polygon-icon" filled />
    <div class="flex-1 mb-1">
      <p class="fs-6 fw-bold mb-1">{{ $t("dataAnalyzer.drawPolygon.DP2") }}</p>
      <p class="fs-9 text-neutral-600">
        {{ $t("dataAnalyzer.drawPolygon.DP3") }}
      </p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.draw-polygon-icon {
  height: 74px;
  width: 64px;
}
</style>
