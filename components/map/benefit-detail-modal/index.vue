<script lang="ts">
import {
  reselectLocationProvider,
  TReselectLocationProvider,
} from "../provider";
import People from "./people.vue";
import Nature from "./nature.vue";
import Climate from "./climate.vue";
import SiteInformation from "./site-information.vue";
import { useAuthStore } from "~/store/auth";

export default defineNuxtComponent({
  name: "BenefitDetailModal",
  components: { People, Nature, Climate, SiteInformation },
  setup() {
    const reselectLocation = inject<TReselectLocationProvider>(
      reselectLocationProvider,
    );

    const auth = useAuthStore();

    return {
      auth,
      reselectLocation,
    };
  },
  methods: {
    showGenerateTemplateModal() {
      // Check login or not
      if (!this.auth.getData()?.isLoggedIn) {
        this.auth.handleCurrent("LOGIN");
        this.auth.showModal();
        return;
      }
      this.showModal("#generateTemplateModal");
    },
  },
});
</script>

<template>
  <div
    id="benefitDetailModal"
    class="modal fade modal-lg"
    tabindex="-1"
    aria-labelledby="benefitDetailModalLabel"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content rounded-3 bg-neutral-100">
        <div
          class="d-flex justify-content-between align-items-center bg-green-darker p-3 rounded-top-2 text-white"
        >
          <div></div>
          <h4>{{ $t("dataAnalyzer.benefitDetail.O1") }}</h4>
          <button
            id="buttonCloseBenefitDetailModal"
            type="button"
            class="btn-close btn-close-white fs-7"
            data-bs-dismiss="modal"
            aria-label="Close"
          />
        </div>
        <div
          class="modal-body py-3 px-0 overflow-y-auto"
          style="max-height: 80vh"
        >
          <SiteInformation />
          <Nature />
          <Climate />
          <People />
          <div class="d-flex flex-row justify-content-evenly">
            <div class="col-5 d-grid">
              <button
                class="d-block btn btn-sm btn-outline-green-primary rounded-pill"
                data-bs-dismiss="modal"
                aria-label="Close"
                @click="reselectLocation"
              >
                Reselect the Area
              </button>
            </div>
            <div class="col-5 d-grid">
              <button
                class="btn btn-sm btn-green-primary rounded-pill"
                data-bs-dismiss="modal"
                aria-label="Close"
                @click="showGenerateTemplateModal"
              >
                Generate Project Document
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
