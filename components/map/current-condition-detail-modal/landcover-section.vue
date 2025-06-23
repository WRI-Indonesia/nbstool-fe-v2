<script lang="ts">
import type { PropType } from "vue";
import LandcoverIcon from "./landcover-icon.vue";
export interface LandcoverItem {
  area_ha: number;
  area_pct: number;
  lc_class: string;
}

export default defineNuxtComponent({
  components: {
    LandcoverIcon,
  },
  props: {
    itemArray: {
      type: Object as PropType<LandcoverItem[]>,
      required: true,
    },
  },
});
</script>

<template>
  <!-- <div> -->
  <div
    v-for="item in $props.itemArray"
    :key="item.lc_class"
    class="d-flex flex-row col-6 gap-3"
  >
    <div>
      <LandcoverIcon :icon-type="item.lc_class" />
    </div>
    <div class="d-flex flex-column gap-2">
      <h6 class="fw-light">{{ item.lc_class }}</h6>
      <h4>{{ item.area_ha }} ha</h4>
      <p class="fw-semibold fs-8">{{ item.area_pct }}%</p>
    </div>
  </div>
  <!-- </div> -->
</template>

<!-- <style lang="scss" scoped>
.built-up-icon {
  width: 40px;
  height: 40px;
}
</style> -->
