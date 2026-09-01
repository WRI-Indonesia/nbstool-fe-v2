<script lang="ts">
import axios, { AxiosResponse } from "axios";
import People from "./people.vue";
import Nature from "./nature.vue";
import Climate from "./climate.vue";
import SiteInformation from "./site-information.vue";
import {
  benefitProvider,
  reselectLocationProvider,
  historyProvider,
  stageProvider,
  type TStageProvider,
  type TBenefitProvider,
  type TReselectLocationProvider,
  type THistoryProvider,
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

    // const injectedStage = inject<TStageProvider>(stageProvider);
    const reselectLocation = inject<TReselectLocationProvider>(
      reselectLocationProvider,
    );
    const injectedBenefit = inject<TBenefitProvider>(benefitProvider);

    const injectedHistory = inject<THistoryProvider>(historyProvider);

    const injectedStage = inject<TStageProvider>(stageProvider);

    const config = useRuntimeConfig();

    return {
      auth,
      router,
      injectedStage,
      injectedBenefit,
      injectedHistory,
      reselectLocation,
      apiUrl: config.public.apiUrl,
    };
  },
  data() {
    return {
      selectedSection: "site-information",
    };
  },
  methods: {
    // getEmailAndToken() {
    //   const { email, token } = this.auth;
    //   if (process.client) {
    //     const sessionToken = sessionStorage.getItem("token");
    //     const sessionEmail = sessionStorage.getItem("email");
    //     return {
    //       email: email ?? sessionEmail,
    //       token: token ?? sessionToken,
    //       isLoggedIn: !!((email || sessionEmail) && (token || sessionToken)),
    //     };
    //   }
    // },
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
      this.$gtm?.push({
        event: "da-generate-project-button-click",
      });
      // Check login or not
      if (!this.auth.getData()?.isLoggedIn) {
        this.auth.handleCurrent("LOGIN");
        this.auth.showModal();
        return;
      }
      // this.showModal("#generateTemplateModal");
      const stage = this.injectedStage?.get();

      if (!stage) return;

      this.injectedStage?.set(6);
      this.injectedHistory?.set(6);
    },
  },
});
</script>

<template>
  <section class="">
    <ApiHandler
      :api-callback="getData"
      :get-data-on-init="!!!injectedBenefit?.get()"
      :spinner-container-class="'p-4'"
    >
      <div
        class="d-flex flex-column px-3 pt-4 pb-4"
        style="box-shadow: 0px 8px 10.8px 0px rgba(4, 76, 62, 0.02)"
      >
        <Breadcrumb
          :back-callback="
            () => {
              const curStage = injectedStage?.get();

              if (curStage && curStage > 0) injectedStage?.set(curStage - 1);
            }
          "
        />
        <div
          class="d-flex flex-row justify-content-between align-items-center mt-4"
        >
          <!-- Benefit Data of Site Information -->
          <p class="text-neutral-800 text-center fs-6 fw-semibold">
            {{ $t("interactiveMap.BC3") }}
          </p>
          <!-- <div
            class="mt-2 my-3"
            style="
              height: 1px;
              width: 45px;
              background-color: rgba(112, 115, 112, 1);
            "
          ></div> -->
          <div class="d-flex flex-row gap-3 position-relative">
            <button
              @click="selectedSection = 'site-information'"
              class="px-2 py-1 rounded"
              :class="
                selectedSection === 'site-information'
                  ? 'bg-primary-25 border border-primary-300 fs-8 fw-semibold text-primary-600'
                  : 'text-text-light-base-second fs-8 fw-regular darken-hover bg-white border border-white'
              "
            >
              <p class="">{{ $t("dataAnalyzer.currentCondition.SI1") }}</p>
            </button>
            <button
              @click="selectedSection = 'nature'"
              class="px-2 py-1 rounded"
              :class="
                selectedSection === 'nature'
                  ? 'bg-primary-25 border border-primary-300 fs-8 fw-semibold text-primary-600'
                  : 'text-text-light-base-second fs-8 fw-regular darken-hover bg-white border border-white'
              "
            >
              <p class="">{{ $t("dataAnalyzer.currentCondition.N1") }}</p>
            </button>
            <button
              @click="selectedSection = 'people'"
              class="px-2 py-1 rounded"
              :class="
                selectedSection === 'people'
                  ? 'bg-primary-25 border border-primary-300 fs-8 fw-semibold text-primary-600'
                  : 'text-text-light-base-second fs-8 fw-regular darken-hover bg-white border border-white'
              "
            >
              <p class="">{{ $t("dataAnalyzer.currentCondition.P1") }}</p>
            </button>
            <button
              @click="selectedSection = 'climate'"
              class="px-2 py-1 rounded"
              :class="
                selectedSection === 'climate'
                  ? 'bg-primary-25 border border-primary-300 fs-8 fw-semibold text-primary-600'
                  : 'text-text-light-base-second fs-8 fw-regular darken-hover bg-white border border-white'
              "
            >
              <p class="">{{ $t("dataAnalyzer.currentCondition.C1") }}</p>
            </button>
          </div>
        </div>
      </div>
      <div>
        <!-- <div id="accordionBenefit" class="accordion border-0">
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
              <MapBenefitDetailModalSiteInformation />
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
              <MapBenefitDetailModalNature />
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
              <MapBenefitDetailModalClimate />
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
              <MapBenefitDetailModalPeople />
              <hr style="opacity: 0.15" />
            </div>
          </div>
        </div> -->
        <div
          class="px-3 pt-4 pb-4 overflow-y-auto"
          style="max-height: calc(100vh - 72px - 137px - 46px)"
        >
          <div
            class=""
            :class="selectedSection === 'site-information' ? '' : 'd-none'"
          >
            <MapBenefitDetailModalSiteInformation />
          </div>
          <div class="" :class="selectedSection === 'nature' ? '' : 'd-none'">
            <MapBenefitDetailModalNature />
          </div>
          <div class="" :class="selectedSection === 'climate' ? '' : 'd-none'">
            <MapBenefitDetailModalClimate />
          </div>
          <div class="" :class="selectedSection === 'people' ? '' : 'd-none'">
            <MapBenefitDetailModalPeople />
          </div>
          <div class="d-flex flex-row justify-content-between gap-3 mt-4">
            <button
              class="btn btn-sm btn-outline-green-primary w-100 rounded-pill"
              @click="
                () => {
                  if (reselectLocation) {
                    reselectLocation();
                  }
                  injectedHistory?.set(1);
                }
              "
            >
              {{ $t("dataAnalyzer.drawPolygon.DP7") }}
              <NbsIconMapRefresh style="width: 18px; height: 18px" />
            </button>
            <button
              class="btn btn-sm btn-green-primary w-100 rounded-pill"
              @click="showGenerateTemplateModal"
            >
              <!-- :class="!!injectedBenefit?.get() ? 'mb-4' : 'mb-2'" -->
              {{ $t("dataAnalyzer.benefit.O1") }}
              <NbsIconDataAnalyzerDoubleChevron
                style="width: 13px; height: 13px"
              />
            </button>
          </div>
        </div>
        <!-- <button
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
        </button> -->
      </div>
    </ApiHandler>
  </section>
</template>

<style lang="scss" scoped>
.bottom-45 {
  bottom: 45px;
}
</style>
