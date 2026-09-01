<script lang="ts">
export default defineNuxtComponent({
  props: {
    iconType: {
      type: String,
      required: true,
    },
  },
});
</script>

<template>
  <div>
    <NbsIconConditionDetailNaturalForest
      v-if="iconType === 'Forest Land'"
      class="land-cover-icon"
    />
    <NbsIconConditionDetailCropland
      v-else-if="iconType === 'Cropland'"
      class="land-cover-icon"
    />
    <NbsIconConditionDetailSparseVegetation
      v-else-if="iconType === 'Grassland'"
      class="land-cover-icon"
    />
    <NbsIconConditionDetailSurfaceWater
      v-else-if="iconType === 'Wetlands'"
      class="land-cover-icon"
    />
    <NbsIconConditionDetailBuiltUp
      v-else-if="iconType === 'Built-up'"
      class="land-cover-icon"
    />
    <NbsIconConditionDetailOtherLand
      v-else-if="iconType === 'Other Land'"
      class="land-cover-icon"
    />
    <div v-else class="land-cover-icon"></div>
  </div>
</template>

<style lang="scss" scoped>
.land-cover-icon {
  width: 80px;
  height: 80px;
}
</style>
