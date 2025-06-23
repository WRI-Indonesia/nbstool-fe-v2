<script lang="ts">
import axios, { AxiosResponse } from "axios";
import People from "./people.vue";
import Nature from "./nature.vue";
import Climate from "./climate.vue";
import SiteInformation from "./site-information.vue";
import {
  benefitProvider,
  reselectLocationProvider,
  stageProvider,
  TBenefitProvider,
  TReselectLocationProvider,
  TStageProvider,
} from "~/components/map/provider";
import { BenefitDto } from "~/components/map/data-analyzer/4-benefit";
import { useAuthStore } from "~/store/auth";

export default defineNuxtComponent({
  components: {
    SiteInformation,
    Nature,
    People,
    Climate,
  },
  props: {
    hideBenefit: {
      type: Function as PropType<() => void>,
      required: true,
    },
  },
  setup() {
    const auth = useAuthStore();
    const router = useRouter();

    const injectedStage = inject<TStageProvider>(stageProvider);
    const reselectLocation = inject<TReselectLocationProvider>(
      reselectLocationProvider,
    );
    const injectedBenefit = inject<TBenefitProvider>(benefitProvider);

    const config = useRuntimeConfig();

    return {
      auth,
      router,
      injectedStage,
      injectedBenefit,
      reselectLocation,
      apiUrl: config.public.apiUrl,
    };
  },
  methods: {
    getEmailAndToken() {
      const { email, token } = this.auth;
      if (process.client) {
        const sessionToken = sessionStorage.getItem("token");
        const sessionEmail = sessionStorage.getItem("email");
        return {
          email: email ?? sessionEmail,
          token: token ?? sessionToken,
          isLoggedIn: !!((email || sessionEmail) && (token || sessionToken)),
        };
      }
    },
    getData() {
      this.injectedBenefit?.set(null);

      const sessionId = this.auth.sessionId;
      const data = { session_id: sessionId || "" };
      return axios
        .get(
          `${this.apiUrl}/geos/feature/benefits?${new URLSearchParams(data).toString()}`,
          { timeout: 600000 },
        )
        .then((res: AxiosResponse<BenefitDto>) => {
          this.injectedBenefit?.set(res.data);
        });
    },
    showModal(id: string) {
      // Create the button element
      const button = document.createElement("button");
      button.setAttribute("type", "button");
      button.setAttribute("class", "d-none"); // Add 'd-none' class
      button.setAttribute("data-bs-toggle", "modal");
      button.setAttribute("data-bs-target", id);

      // Add an event listener to click the button
      button.addEventListener("click", () => {
        // Remove the button from the "__nuxt" container
        const container = document.getElementById("__nuxt") as HTMLElement;
        container.removeChild(button);
      });

      // Append the button to the "__nuxt" container
      const container = document.getElementById("__nuxt") as HTMLElement;
      container.appendChild(button);

      // Programmatically trigger a click event on the button
      button.click();
    },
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
  <ApiHandler :api-callback="getData">
    <div>
      <div id="accordionBenefit" class="accordion border-0">
        <div class="accordion-item border-0">
          <button
            class="accordion-button fs-7 text-black collapsed p-2 rounded-2 border-0 fw-semibold lh-120 darken-hover-light-force bg-white"
            data-bs-toggle="collapse"
            data-bs-target="#accordionBenefitSiteInformation"
            aria-expanded="false"
          >
            {{ $t("dataAnalyzer.currentCondition.SI1") }}
          </button>
          <div
            id="accordionBenefitSiteInformation"
            class="accordion-collapse collapse pt-2"
          >
            <SiteInformation />
            <hr style="opacity: 0.15" />
          </div>
        </div>
        <div class="accordion-item border-0">
          <button
            class="accordion-button fs-7 text-black collapsed p-2 rounded-2 border-0 fw-semibold lh-120 darken-hover-light-force bg-white"
            data-bs-toggle="collapse"
            data-bs-target="#accordionBenefitNature"
            aria-expanded="false"
          >
            {{ $t("dataAnalyzer.currentCondition.N1") }}
          </button>
          <div
            id="accordionBenefitNature"
            class="accordion-collapse collapse pt-2"
          >
            <Nature />
            <hr style="opacity: 0.15" />
          </div>
        </div>
        <div class="accordion-item border-0">
          <button
            class="accordion-button fs-7 text-black collapsed p-2 rounded-2 border-0 fw-semibold lh-120 darken-hover-light-force bg-white"
            data-bs-toggle="collapse"
            data-bs-target="#accordionBenefitClimate"
            aria-expanded="false"
          >
            {{ $t("dataAnalyzer.currentCondition.C1") }}
          </button>
          <div
            id="accordionBenefitClimate"
            class="accordion-collapse collapse pt-2"
          >
            <Climate />
            <hr style="opacity: 0.15" />
          </div>
        </div>
        <div class="accordion-item border-0">
          <button
            class="accordion-button fs-7 text-black collapsed p-2 rounded-2 border-0 fw-semibold lh-120 darken-hover-light-force bg-white"
            data-bs-toggle="collapse"
            data-bs-target="#accordionBenefitPeople"
            aria-expanded="false"
          >
            {{ $t("dataAnalyzer.currentCondition.P1") }}
          </button>
          <div
            id="accordionBenefitPeople"
            class="accordion-collapse collapse pt-2"
          >
            <People />
            <hr style="opacity: 0.15" />
          </div>
        </div>
      </div>
      <button
        class="btn btn-sm btn-outline-green-primary w-100 rounded-pill mb-2 mt-3"
        @click="reselectLocation"
      >
        {{ $t("dataAnalyzer.drawPolygon.DP7") }}
        <NbsIconMapRefresh style="width: 18px; height: 18px" />
      </button>
      <button
        class="btn btn-sm btn-green-primary w-100 rounded-pill"
        :class="!!injectedBenefit?.get() ? 'mb-4' : 'mb-2'"
        @click="showGenerateTemplateModal"
      >
        {{ $t("dataAnalyzer.benefit.O1") }}
        <NbsIconDataAnalyzerDoubleChevron style="width: 13px; height: 13px" />
      </button>
      <button
        class="position-sticky ms-auto d-block btn btn-green-darker rounded-pill btn-sm shadow text-white z-1000 px-3 py-2"
        :class="!!injectedBenefit?.get() ? 'bottom-45' : 'bottom-0'"
        @click="hideBenefit"
      >
        {{ $t("dataAnalyzer.benefit.O2") }}
        <Icon name="mingcute:settings-2-line" class="fs-5" />
      </button>
      <button
        v-if="!!injectedBenefit?.get()"
        class="position-sticky ms-auto d-block btn btn-green-darker rounded-pill btn-sm shadow text-white z-1000 px-3"
        style="bottom: 0"
        @click="showModal('#benefitDetailModal')"
      >
        {{ $t("dataAnalyzer.benefit.O3") }}
        <NbsIconDataAnalyzerArrowTopRight style="width: 25px; height: 25px" />
      </button>
    </div>
  </ApiHandler>
</template>

<style lang="scss" scoped>
.bottom-45 {
  bottom: 45px;
}
</style>
