<script lang="ts">
import SiteInformation from "./site-information.vue";
import Climate from "./climate.vue";
import Nature from "./nature.vue";
import People from "./people.vue";

export default defineNuxtComponent({
  name: "CurrentConditionDetailModal",
  components: { SiteInformation, Climate, Nature, People },
});
</script>

<template>
  <div
    id="currentConditionDetailModal"
    class="modal fade"
    tabindex="-1"
    aria-labelledby="currentConditionDetailModalLabel"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-lg">
      <div class="modal-content">
        <div
          class="modal-header justify-content-center bg-green-darker text-white position-relative"
        >
          <h5 id="detailConditionLabel" class="modal-title">
            {{ $t("dataAnalyzer.currentConditionDetail.O1") }}
          </h5>

          <div class="position-absolute pr-3 end-0">
            <button
              type="button"
              class="btn-close btn-close-white"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
        </div>
        <div
          class="modal-body p-0 overflow-y-auto"
          style="max-height: 80vh; overflow-y: auto"
        >
          <SiteInformation />
          <Nature />
          <Climate />
          <People />
        </div>
      </div>
    </div>
  </div>
</template>
