<script lang="ts">
import axios, { type AxiosResponse } from "axios";
import {
  climateProvider,
  natureProvider,
  peopleProvider,
  goBackProvider,
  reselectLocationProvider,
  siteInformationProvider,
  stageProvider,
  historyProvider,
  type TClimateProvider,
  type TNatureProvider,
  type TPeopleProvider,
  type TReselectLocationProvider,
  type TSiteInformationProvider,
  type TStageProvider,
  type TGoBackProvider,
  type THistoryProvider,
} from "~/components/map/provider";
import People from "~/components/map/data-analyzer/3-current-condition/people/index.vue";
import Nature from "~/components/map/data-analyzer/3-current-condition/nature/index.vue";
import SiteInformation from "~/components/map/data-analyzer/3-current-condition/site-information/index.vue";
import Climate from "~/components/map/data-analyzer/3-current-condition/climate/index.vue";
import type { SiteInformationResDto } from "~/components/map/data-analyzer/3-current-condition/site-information/index";
import type { PeopleGeneralDto } from "~/components/map/data-analyzer/3-current-condition/people";
import type { NatureResDto } from "~/components/map/data-analyzer/3-current-condition/nature/index";
import type { ClimateResDto } from "~/components/map/data-analyzer/3-current-condition/climate";
import type { PeopleResDto } from "~/components/map/data-analyzer/3-current-condition/people";
import { useAuthStore } from "~/store/auth";

export default defineNuxtComponent({
  components: {
    People,
    SiteInformation,
    Climate,
    Nature,
  },
  setup() {
    const config = useRuntimeConfig();
    const auth = useAuthStore();

    const injectedStage = inject<TStageProvider>(stageProvider);
    const injectedHistory = inject<THistoryProvider>(historyProvider);
    const reselectLocation = inject<TReselectLocationProvider>(
      reselectLocationProvider,
    );
    const goBackHandler = inject<TGoBackProvider>(goBackProvider);
    const injectedNature = inject<TNatureProvider>(natureProvider);
    const injectedPeople =
      inject<TPeopleProvider<PeopleGeneralDto>>(peopleProvider);
    const injectedClimate = inject<TClimateProvider>(climateProvider);
    const injectedSiteInformation = inject<TSiteInformationProvider>(
      siteInformationProvider,
    );

    return {
      injectedStage,
      reselectLocation,
      injectedNature,
      injectedPeople,
      injectedClimate,
      injectedSiteInformation,
      goBackHandler,
      injectedHistory,
      apiUrl: config.public.apiUrl,
      auth,
    };
  },
  data() {
    return {
      selectedSection: "site-information",
      isLoadingSiteInformation: true,
      isLoadingNature: true,
      isLoadingClimate: true,
      isLoadingPeople: true,
    };
  },
  methods: {
    // showDetailModal() {
    //   // Create the button element
    //   const button = document.createElement("button");
    //   button.setAttribute("type", "button");
    //   button.setAttribute("class", "d-none"); // Add 'd-none' class
    //   button.setAttribute("data-bs-toggle", "modal");
    //   button.setAttribute("data-bs-target", "#currentConditionDetailModal");
    //   // Add an event listener to click the button
    //   button.addEventListener("click", () => {
    //     // Remove the button from the "__nuxt" container
    //     const container = document.getElementById("__nuxt") as HTMLElement;
    //     container.removeChild(button);
    //   });
    //   // Append the button to the "__nuxt" container
    //   const container = document.getElementById("__nuxt") as HTMLElement;
    //   container.appendChild(button);
    //   // Programmatically trigger a click event on the button
    //   button.click();
    // },
    getSiteInformationData() {
      const data = {
        section_type: "site_information",
        session_id: this.auth?.sessionId || "",
      };
      this.isLoadingSiteInformation = true;
      axios
        .get(
          `${this.apiUrl}/geos/feature/current-condition?${new URLSearchParams(data).toString()}`,
          {
            headers: {
              "Content-Type": "application/json",
            },
          },
        )
        .then((res: AxiosResponse<SiteInformationResDto>) => {
          const siteInformation = res.data.result.site_information;
          this.injectedSiteInformation?.set(siteInformation);
          // this.$data.data = siteInformation;
        })
        .finally(() => {
          this.isLoadingSiteInformation = false;
        });
    },
    getNatureData() {
      const data = {
        section_type: "nature",
        session_id: this.auth?.sessionId || "",
      };
      this.isLoadingNature = true;
      axios
        .get(
          `${this.apiUrl}/geos/feature/current-condition?${new URLSearchParams(data).toString()}`,
          {
            headers: {
              "Content-Type": "application/json",
            },
          },
        )
        .then((res: AxiosResponse<NatureResDto>) => {
          const natureData = res.data.result.nature;
          this.injectedNature?.set(natureData);
          // this.$data.data = natureData;
        })
        .finally(() => {
          this.isLoadingNature = false;
        });
    },
    getClimateData() {
      const data = {
        section_type: "climate",
        session_id: this.auth?.sessionId || "",
      };
      this.isLoadingClimate = true;

      axios
        .get(
          `${this.apiUrl}/geos/feature/current-condition?${new URLSearchParams(data).toString()}`,
          {
            headers: {
              "Content-Type": "application/json",
            },
          },
        )
        .then((res: AxiosResponse<ClimateResDto>) => {
          const burnedLandData = res.data.result.climate;
          this.injectedClimate?.set(burnedLandData);
          // this.$data.data = burnedLandData;
          // this.$data.burnedLandChart = initBurnedLandChart(
          //   burnedLandData.burned_area.graph_data,
          //   this.$t("dataAnalyzer.currentCondition.C10"),
          //   this.$t("dataAnalyzer.currentCondition.C8"),
          // );

          // this.$data.climateCarbonChart = initClimateCarbonChart({
          //   aboveGroundBiomass: 20,
          //   belowGroundBiomass: 30,
          //   soilOrganicCarbon: 50,
          // });
        })
        .finally(() => {
          this.isLoadingClimate = false;
        });
    },
    getPeopleData() {
      const data = {
        section_type: "people",
        session_id: this.auth?.sessionId || "",
      };
      this.isLoadingPeople = true;
      axios
        .get(
          `${this.apiUrl}/geos/feature/current-condition?${new URLSearchParams(data).toString()}`,
          {
            headers: {
              "Content-Type": "application/json",
            },
          },
        )
        .then((res: AxiosResponse<PeopleResDto>) => {
          const peopleData = res.data.result.people;
          this.injectedPeople?.set(peopleData as PeopleGeneralDto);
          // this.$data.data = peopleData;

          // this.$data.genderProportionChart = initGenderProportion({
          //   man: peopleData.demography.pria_pct,
          //   woman: peopleData.demography.wanita_pct,
          //   title: this.$t("dataAnalyzer.currentCondition.P3"),
          // });
          // this.$data.ageGroupChart = initAgeGroupChart({
          //   age10to30: peopleData.demography.u_10_30,
          //   age31to50: peopleData.demography.u_31_50,
          //   ageUpper50: peopleData.demography.u_a50,
          // });
          // this.$data.waterChart = initWaterChart({
          //   groundWater: peopleData.water.ground_water ?? 0,
          //   other: peopleData.water.other ?? 0,
          //   surfaceWater: peopleData.water.surface_water ?? 0,
          //   description: [
          //     this.$t("dataAnalyzer.currentCondition.P19"),
          //     this.$t("dataAnalyzer.currentCondition.P20"),
          //     this.$t("dataAnalyzer.currentCondition.P21"),
          //   ],
          // });
        })
        .finally(() => {
          this.isLoadingPeople = false;
        });
    },
  },
  mounted() {
    if (!this.injectedSiteInformation?.get()) this.getSiteInformationData();
    else this.isLoadingSiteInformation = false;
    if (!this.injectedPeople?.get()) this.getNatureData();
    else this.isLoadingNature = false;
    if (!this.injectedNature?.get()) this.getClimateData();
    else this.isLoadingClimate = false;
    if (!this.injectedClimate?.get()) this.getPeopleData();
    else this.isLoadingPeople = false;
  },
  computed: {
    isShowDetailButton(): boolean {
      return (
        !!this.injectedPeople?.get() &&
        !!this.injectedNature?.get() &&
        !!this.injectedClimate?.get() &&
        !!this.injectedSiteInformation?.get()
      );
    },
    computedSiteInformation(): boolean {
      return !!this.injectedSiteInformation?.get();
    },
    computedNature(): boolean {
      return !!this.injectedNature?.get();
    },
    computedClimate(): boolean {
      return !!this.injectedClimate?.get();
    },
    computedPeople(): boolean {
      return !!this.injectedPeople?.get();
    },
  },
});
</script>

<template>
  <section id="accordionCurrentCondition" class="accordion border-0 mb-3">
    <div
      class="d-flex flex-column px-3 pt-4 pb-4"
      style="box-shadow: 0px 8px 10.8px 0px rgba(4, 76, 62, 0.02)"
    >
      <Breadcrumb
        :back-callback="
          () => {
            if (goBackHandler) {
              goBackHandler();
            }
          }
        "
      />
      <div
        class="d-flex flex-row justify-content-between align-items-center mt-4"
      >
        <!-- Current Condition Data of Site Information -->
        <p class="text-neutral-800 text-center fs-6 fw-semibold">
          {{ $t("interactiveMap.BC2") }}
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
            class="px-2 py-1 rounded d-flex flex-row align-items-center gap-2"
            :class="
              selectedSection === 'site-information'
                ? 'bg-primary-25 border border-primary-300 fs-8 fw-semibold text-primary-600'
                : 'text-text-light-base-second fs-8 fw-regular darken-hover bg-white border border-white'
            "
          >
            <div v-if="isLoadingSiteInformation" class="">
              <span
                class="spinner-border spinner-border-sm mt-1"
                role="status"
              ></span>
            </div>
            <p class="">{{ $t("dataAnalyzer.currentCondition.SI1") }}</p>
          </button>
          <button
            @click="selectedSection = 'nature'"
            class="px-2 py-1 rounded d-flex flex-row align-items-center gap-2"
            :class="
              selectedSection === 'nature'
                ? 'bg-primary-25 border border-primary-300 fs-8 fw-semibold text-primary-600'
                : 'text-text-light-base-second fs-8 fw-regular darken-hover bg-white border border-white'
            "
          >
            <div v-if="isLoadingNature" class="">
              <span
                class="spinner-border spinner-border-sm mt-1"
                role="status"
              ></span>
            </div>
            <p class="">{{ $t("dataAnalyzer.currentCondition.N1") }}</p>
          </button>
          <button
            @click="selectedSection = 'people'"
            class="px-2 py-1 rounded d-flex flex-row align-items-center gap-2"
            :class="
              selectedSection === 'people'
                ? 'bg-primary-25 border border-primary-300 fs-8 fw-semibold text-primary-600'
                : 'text-text-light-base-second fs-8 fw-regular darken-hover bg-white border border-white'
            "
          >
            <div v-if="isLoadingPeople" class="">
              <span
                class="spinner-border spinner-border-sm mt-1"
                role="status"
              ></span>
            </div>
            <p class="">{{ $t("dataAnalyzer.currentCondition.P1") }}</p>
          </button>
          <button
            @click="selectedSection = 'climate'"
            class="px-2 py-1 rounded d-flex flex-row align-items-center gap-2"
            :class="
              selectedSection === 'climate'
                ? 'bg-primary-25 border border-primary-300 fs-8 fw-semibold text-primary-600'
                : 'text-text-light-base-second fs-8 fw-regular darken-hover bg-white border border-white'
            "
          >
            <div v-if="isLoadingClimate" class="">
              <span
                class="spinner-border spinner-border-sm mt-1"
                role="status"
              ></span>
            </div>
            <p class="">{{ $t("dataAnalyzer.currentCondition.C1") }}</p>
          </button>
        </div>
      </div>
    </div>
    <div
      class="px-3 pt-4 pb-4 overflow-y-auto"
      style="max-height: calc(100vh - 72px - 137px - 46px)"
    >
      <div
        class=""
        :class="selectedSection === 'site-information' ? '' : 'd-none'"
      >
        <!-- <ApiHandler
          v-if="!injectedSiteInformation?.get()"
          :api-callback="getSiteInformationData"
        >
        </ApiHandler> -->
        <div
          v-if="isLoadingSiteInformation"
          class="all-center flex-column gap-3 pt-3"
        >
          <div
            class="spinner-border m-2 text-green-secondary"
            style="height: 3.5rem; width: 3.5rem"
            role="status"
          >
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
        <MapCurrentConditionDetailModalSiteInformation v-else />
      </div>
      <div class="" :class="selectedSection === 'nature' ? '' : 'd-none'">
        <!-- <ApiHandler v-if="!injectedNature?.get()" :api-callback="getNatureData">
        </ApiHandler> -->
        <div v-if="isLoadingNature" class="all-center flex-column gap-3 pt-3">
          <div
            class="spinner-border m-2 text-green-secondary"
            style="height: 3.5rem; width: 3.5rem"
            role="status"
          >
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
        <MapCurrentConditionDetailModalNature v-else />
      </div>
      <div class="" :class="selectedSection === 'climate' ? '' : 'd-none'">
        <!-- <ApiHandler
          v-if="!injectedClimate?.get()"
          :api-callback="getClimateData"
        >
        </ApiHandler> -->
        <div v-if="isLoadingClimate" class="all-center flex-column gap-3 pt-3">
          <div
            class="spinner-border m-2 text-green-secondary"
            style="height: 3.5rem; width: 3.5rem"
            role="status"
          >
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
        <MapCurrentConditionDetailModalClimate v-else />
      </div>
      <div class="" :class="selectedSection === 'people' ? '' : 'd-none'">
        <!-- <ApiHandler v-if="!injectedPeople?.get()" :api-callback="getPeopleData">
        </ApiHandler> -->
        <div v-if="isLoadingPeople" class="all-center flex-column gap-3 pt-3">
          <div
            class="spinner-border m-2 text-green-secondary"
            style="height: 3.5rem; width: 3.5rem"
            role="status"
          >
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>
        <MapCurrentConditionDetailModalPeople v-else />
      </div>
      <div class="d-flex flex-row justify-content-between gap-3 mt-4">
        <button
          class="btn btn-sm btn-outline-green-primary w-100 rounded-pill mb-2"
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
          :disabled="!isShowDetailButton"
          :class="isShowDetailButton ? 'btn-neutral-500' : ''"
          class="btn btn-sm btn-green-primary w-100 rounded-pill mb-2"
          @click="
            () => {
              injectedStage?.set(4);
              injectedHistory?.set(4);

              $gtm?.push({
                event: 'da-select-intervention-bottom-click',
              });
            }
          "
        >
          {{ $t("dataAnalyzer.currentCondition.O2") }}
          <NbsIconDataAnalyzerDoubleChevron style="width: 13px; height: 13px" />
        </button>
      </div>
    </div>
    <!-- <div class="accordion-item border-0">
      <button
        class="accordion-button fs-7 text-black collapsed p-2 rounded-2 border-0 fw-semibold lh-120 darken-hover-light-force bg-white"
        data-bs-toggle="collapse"
        data-bs-target="#accordionCurrentConditionSiteInformation"
        aria-expanded="false"
      >
        {{ $t("dataAnalyzer.currentCondition.SI1") }}
      </button>
      <div
        id="accordionCurrentConditionSiteInformation"
        class="accordion-collapse collapse pt-2"
      >
        <SiteInformation />
      </div>
      <hr class="my-2" />
    </div>
    <div class="accordion-item border-0">
      <button
        class="accordion-button fs-7 text-black collapsed p-2 rounded-2 border-0 fw-semibold lh-120 darken-hover-light-force bg-white"
        data-bs-toggle="collapse"
        data-bs-target="#accordionCurrentConditionNature"
        aria-expanded="false"
      >
        {{ $t("dataAnalyzer.currentCondition.N1") }}
      </button>
      <div
        id="accordionCurrentConditionNature"
        class="accordion-collapse collapse pt-2"
      >
        <Nature />
      </div>
      <hr class="my-2" />
    </div>
    <div class="accordion-item border-0">
      <button
        class="accordion-button fs-7 text-black collapsed p-2 rounded-2 border-0 fw-semibold lh-120 darken-hover-light-force bg-white"
        data-bs-toggle="collapse"
        data-bs-target="#accordionCurrentConditionClimate"
        aria-expanded="false"
      >
        {{ $t("dataAnalyzer.currentCondition.C1") }}
      </button>
      <div
        id="accordionCurrentConditionClimate"
        class="accordion-collapse collapse pt-2"
      >
        <Climate />
      </div>
      <hr class="my-2" />
    </div>
    <div class="accordion-item border-0">
      <button
        class="accordion-button fs-7 text-black collapsed p-2 rounded-2 border-0 fw-semibold lh-120 darken-hover-light-force bg-white"
        data-bs-toggle="collapse"
        data-bs-target="#accordionCurrentConditionPeople"
        aria-expanded="false"
      >
        {{ $t("dataAnalyzer.currentCondition.P1") }}
      </button>
      <div
        id="accordionCurrentConditionPeople"
        class="accordion-collapse collapse pt-2"
      >
        <People />
      </div>
      <hr class="my-2" />
    </div> -->
  </section>
  <!-- <button
    :disabled="!isShowDetailButton"
    :class="isShowDetailButton ? 'btn-neutral-500' : ''"
    class="position-sticky btn btn-green-darker rounded-pill btn-sm shadow text-white z-1000 px-3"
    style="left: 180px; bottom: 0"
    @click="showDetailModal"
  >
    {{ $t("dataAnalyzer.currentCondition.O3") }}
    <NbsIconDataAnalyzerArrowTopRight style="width: 25px; height: 25px" />
  </button> -->
</template>

<style lang="scss" scoped>
.accordion-button:focus {
  box-shadow: none;
}
</style>
