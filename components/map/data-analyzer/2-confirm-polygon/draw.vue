<script lang="ts">
export default defineNuxtComponent({});
</script>

<template>
  <div class="d-flex flex-row gap-4 p-3 align-items-center rounded-1">
    <!-- <div
    class="d-flex flex-row gap-4 p-3 align-items-center border-1 border-green-primary border-dashed bg-green-lighter rounded-1"
  > -->
    <div>
      <NbsIconMapDrawPolygon
        class="draw-polygon-icon"
        filled
        style="height: 64px; width: 64px"
      />
    </div>
    <div class="d-flex flex-column gap-2">
      <p class="fs-7 fw-semibold text-neutral-800 lh-120">
        {{ $t("dataAnalyzer.drawPolygon.DP2") }}
      </p>
      <p class="fs-9 fw-medium text-neutral-600 lh-145">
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
