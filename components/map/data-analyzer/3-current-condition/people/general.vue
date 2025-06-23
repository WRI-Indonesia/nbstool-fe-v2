<script lang="ts">
import Highcharts from "highcharts";
import { initGenderProportion } from "./gender-proportion-chart";
import { initAgeGroupChart } from "./age-group-chart";
import { initWaterChart } from "./water-chart";
import type { PeopleDto } from "./index";
import {
  peopleProvider,
  type TPeopleProvider,
} from "~/components/map/provider";
import { useAuthStore } from "~/store/auth";

export default defineNuxtComponent({
  setup() {
    const config = useRuntimeConfig();
    const injectedPeople =
      inject<TPeopleProvider<PeopleGeneralDto>>(peopleProvider);
    const auth = useAuthStore();

    return {
      apiUrl: config.public.apiUrl,
      injectedPeople,
      auth,
    };
  },
  data() {
    return {
      data: null as PeopleDto | null,
      genderProportionChart: null as Highcharts.Chart | null,
      ageGroupChart: null as Highcharts.Chart | null,
      waterChart: null as Highcharts.Chart | null,
    };
  },
  // methods: {
  //   getData() {
  //     const data = {
  //       section_type: "people",
  //       session_id: this.auth?.sessionId || "",
  //     };
  //     return axios
  //       .get(
  //         `${this.apiUrl}/geos/feature/current-condition?${new URLSearchParams(data).toString()}`,
  //         {
  //           headers: {
  //             "Content-Type": "application/json",
  //           },
  //         },
  //       )
  //       .then((res: AxiosResponse<PeopleResDto>) => {
  //         const peopleData = res.data.result.people;
  //         this.injectedPeople?.set(peopleData);
  //         this.$data.data = peopleData;
  //       });
  //   },
  // },
  mounted() {
    this.$data.genderProportionChart = initGenderProportion({
      man: this.injectedPeople?.get()?.demography.pria_pct || -1,
      woman: this.injectedPeople?.get()?.demography.wanita_pct || -1,
      title: this.$t("dataAnalyzer.currentCondition.P3"),
    });
    this.$data.ageGroupChart = initAgeGroupChart({
      age10to30: this.injectedPeople?.get()?.demography.u_10_30 || -1,
      age31to50: this.injectedPeople?.get()?.demography.u_31_50 || -1,
      ageUpper50: this.injectedPeople?.get()?.demography.u_a50 || -1,
    });
    this.$data.waterChart = initWaterChart({
      groundWater: this.injectedPeople?.get()?.water.ground_water ?? 0,
      other: this.injectedPeople?.get()?.water.other ?? 0,
      surfaceWater: this.injectedPeople?.get()?.water.surface_water ?? 0,
      description: [
        this.$t("dataAnalyzer.currentCondition.P19"),
        this.$t("dataAnalyzer.currentCondition.P20"),
        this.$t("dataAnalyzer.currentCondition.P21"),
      ],
    });
  },
  beforeUnmount() {
    this.$data.genderProportionChart?.destroy();
    this.$data.ageGroupChart?.destroy();
    this.$data.waterChart?.destroy();
  },
  computed: {
    ageGroup() {
      return {
        10_30: (
          this.injectedPeople?.get()?.demography.u_10_30 ?? 0
        ).toLocaleString("en"),
        31_50: (
          this.injectedPeople?.get()?.demography.u_31_50 ?? 0
        ).toLocaleString("en"),
        u50: (this.injectedPeople?.get()?.demography.u_a50 ?? 0).toLocaleString(
          "en",
        ),
      };
    },
    unemployment() {
      return {
        total: (
          this.injectedPeople?.get()?.employment.pengangguran ?? 0
        ).toLocaleString("en"),
        pct:
          (
            this.injectedPeople?.get()?.employment.pengangguran_pct ?? 0
          ).toFixed(2) + " %",
      };
    },
  },
});
</script>

<template>
  <section id="current-condition-people">
    <!-- <ApiHandler :api-callback="getData"> -->
    <div>
      <!-- SECTION 1 -->
      <div class="p-3 bg-tertiary-100 text-neutral-700 rounded-3 mb-3">
        <div class="fs-10 fw-semibold lh-145 text-neutral-700 mb-2">
          {{ $t("dataAnalyzer.currentCondition.P2") }}
        </div>

        <!-- SECTION 1.1 -->
        <div class="row gx-1 mb-3">
          <div class="col-4 all-center">
            <div id="genderProportionChart"></div>
          </div>
          <div class="col-8 d-flex flex-column justify-content-center gap-2">
            <div class="bg-white p-2 rounded-2 px-2">
              <div class="d-flex gap-2 align-items-center">
                <div class="d-flex flex-row align-items-center gap-2">
                  <div
                    style="height: 8px; width: 8px"
                    class="rounded-circle bg-blue-secondary shadow-sm"
                  ></div>
                  <span class="fs-10 fw-regular lh-145 text-neutral-700">
                    {{
                      injectedPeople
                        ?.get()
                        ?.demography.pria.toLocaleString("en")
                    }}&nbsp;
                    {{ $t("dataAnalyzer.currentCondition.P4") }}
                  </span>
                </div>

                <span class="fw-semibold fs-9 text-neutral-900 lh-120">
                  {{
                    (injectedPeople?.get()?.demography.pria_pct ?? 0).toFixed(
                      2,
                    )
                  }}&nbsp;
                  {{ $t("dataAnalyzer.currentCondition.P5") }}
                </span>
              </div>
            </div>

            <div class="bg-white p-2 rounded-2 px-2">
              <div class="d-flex gap-2 align-items-center">
                <div class="d-flex flex-row align-items-center gap-2">
                  <div
                    style="height: 8px; width: 8px"
                    class="rounded-circle bg-red-secondary shadow-sm"
                  ></div>
                  <span class="fs-10 fw-regular lh-145 text-neutral-700">
                    {{
                      injectedPeople
                        ?.get()
                        ?.demography.wanita.toLocaleString("en")
                    }}&nbsp;
                    {{ $t("dataAnalyzer.currentCondition.P4") }}
                  </span>
                </div>

                <span class="fw-semibold fs-9 text-neutral-900 lh-120">
                  {{
                    (injectedPeople?.get()?.demography.wanita_pct ?? 0).toFixed(
                      2,
                    )
                  }}&nbsp;
                  {{ $t("dataAnalyzer.currentCondition.P6") }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- SECTION 1.2 -->
        <div class="row gx-3 mb-3">
          <div class="col-4 all-center">
            <div id="ageGroupChart"></div>
          </div>
          <div class="col-8 d-flex flex-column justify-content-center">
            <div class="fs-9 fw-medium lh-145 text-neutral-900 mb-2">
              {{ $t("dataAnalyzer.currentCondition.P7") }}
            </div>
            <ul class="fs-10 m-0">
              <li class="mb-1">
                <div class="d-flex gap-2">
                  <div
                    style="width: 35px"
                    class="fw-regular lh-145 text-neutral-700"
                  >
                    10-30
                  </div>
                  <div class="flex-1">
                    <span class="fw-regular lh-145 text-neutral-700 mr-2">
                      {{ ageGroup[1030] }}&nbsp;
                      {{ $t("dataAnalyzer.currentCondition.P4") }}
                    </span>
                    <span class="fw-bold fs-10">
                      {{
                        `${injectedPeople?.get()?.demography.u_10_30_pct.toFixed(2)}%`
                      }}
                    </span>
                  </div>
                </div>
              </li>
              <li class="mb-1">
                <div class="d-flex gap-2">
                  <div style="width: 35px">31-50</div>
                  <div class="flex-1">
                    <span class="fw-regular lh-145 text-neutral-700 mr-2">
                      {{ ageGroup[3150] }}&nbsp;
                      {{ $t("dataAnalyzer.currentCondition.P4") }}
                    </span>
                    <span class="fw-bold fs-10">
                      {{
                        `${injectedPeople?.get()?.demography.u_31_50_pct.toFixed(2)}%`
                      }}
                    </span>
                  </div>
                </div>
              </li>
              <li class="mb-1">
                <div class="d-flex gap-2">
                  <div style="width: 35px">>50</div>
                  <div class="flex-1">
                    <span class="fw-regular lh-145 text-neutral-700 mr-2">
                      {{ ageGroup.u50 }}&nbsp;
                      {{ $t("dataAnalyzer.currentCondition.P4") }}
                    </span>
                    <span class="fw-bold fs-10">
                      {{
                        `${injectedPeople?.get()?.demography.u_a50_pct.toFixed(2)}%`
                      }}
                    </span>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- SECTION 2 -->
      <div class="p-3 bg-orange-primary text-white rounded-3 mb-3">
        <h6 class="fs-10 fw-semibold lh-145 text-neutral-200 mb-3">
          {{ $t("dataAnalyzer.currentCondition.P8") }}
        </h6>
        <div class="row gx-3">
          <div class="col-6">
            <div
              class="bg-orange-darker px-3 py-2 rounded-3 h-100 d-flex flex-column justify-content-center"
            >
              <div class="fs-9 fw-medium lh-145 mb-1">
                {{ unemployment.total }}&nbsp;
                {{ $t("dataAnalyzer.currentCondition.P4") }}&nbsp;
                {{ `(${unemployment.pct})` }}
              </div>
              <div class="fs-10 fw-regular lh-145">
                {{ $t("dataAnalyzer.currentCondition.P9") }}
              </div>
            </div>
          </div>
          <div class="col-6">
            <div
              class="bg-orange-darker px-3 py-2 rounded-3 h-100 d-flex flex-row gap-2 align-items-center"
            >
              <div class="fs-9 fw-medium lh-145">
                {{ $t("dataAnalyzer.currentCondition.P10") }}:
              </div>
              <div class="fs-10 fw-regular lh-145">
                {{ injectedPeople?.get()?.employment.sektor }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SECTION 3 -->
      <div class="d-flex position-relative mb-3">
        <div class="bg-orange-primary text-white p-3 rounded-start-3 w-4xs">
          <h6 class="fs-10 fw-semibold lh-145 text-neutral-200">
            {{ $t("dataAnalyzer.currentCondition.P11") }}
          </h6>
          <div
            class="position-absolute d-flex align-items-center py-2 text-dark fs-9"
          >
            <div class="row gx-0">
              <div class="col-7">
                <div class="bg-white rounded-3 p-2">
                  <div
                    v-if="injectedPeople?.get()?.ethnicity?.length"
                    class="fs-10 fw-regular lh-145 text-neutral-800 mb-1"
                  >
                    {{ $t("dataAnalyzer.currentCondition.P12") }}
                  </div>
                  <div
                    v-else
                    class="fs-10 fw-regular lh-145 text-neutral-800 mb-1"
                  >
                    {{ $t("dataAnalyzer.currentCondition.P13") }}
                  </div>
                  <ul
                    v-if="injectedPeople?.get()?.ethnicity?.length"
                    class="m-0 p-0 ps-2 fs-11 fw-regular lh-145 text-neutral-700 d-flex flex-row flex-wrap col-8"
                  >
                    <li
                      v-for="ethnicity in injectedPeople?.get()?.ethnicity"
                      :key="ethnicity"
                      class="d-inline col-6"
                    >
                      &#8227; {{ ethnicity }}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="flex-1">
          <img
            src="@/assets/images/condition-detail/ethnicity.png"
            alt="Ethnicity"
            class="w-100 rounded-end-3"
          />
        </div>
      </div>

      <!-- SECTION 4 -->
      <div class="row gx-3">
        <!-- SECTION 4.1 -->
        <div class="col-6">
          <div class="bg-orange-lighter px-3 py-2 rounded-3 h-100">
            <h6 class="fs-10 fw-semibold lh-145 text-black mb-2">
              {{ $t("dataAnalyzer.currentCondition.P14") }}
            </h6>
            <div class="row">
              <h3 class="col-6 fs-5 fw-semibold lh-145 text-black text-center">
                {{ injectedPeople?.get()?.health.facilities ?? 0 }}
              </h3>
              <h3 class="col-6 fs-5 fw-semibold lh-145 text-black text-center">
                {{ injectedPeople?.get()?.health.med_work ?? 0 }}
              </h3>
            </div>
            <div class="row my-1">
              <div
                class="col-6 fs-10 fw-regular lh-120 text-neutral-800 text-center all-center"
              >
                {{ $t("dataAnalyzer.currentCondition.P15") }}
              </div>
              <div
                class="col-6 fs-10 fw-regular lh-120 text-neutral-800 text-center all-center"
              >
                {{ $t("dataAnalyzer.currentCondition.P16") }}
              </div>
            </div>
            <div class="row gx-3">
              <div class="col-6 all-center">
                <NbsIconConditionDetailHealthFacility
                  filled
                  style="width: 60px; height: 60px"
                />
              </div>
              <div class="col-6 all-center">
                <NbsIconConditionDetailMedicalWorkers
                  filled
                  style="width: 70px; height: 60px"
                />
              </div>
            </div>
          </div>
        </div>
        <!-- SECTION 4.2 -->
        <div class="col-6">
          <div
            class="bg-orange-lighter px-3 py-2 rounded-3 h-100 d-flex flex-column"
          >
            <h6 class="fs-10 fw-semibold lh-145 text-black mb-1">
              {{ $t("dataAnalyzer.currentCondition.P17") }}
            </h6>
            <div class="fs-10 fw-regular lh-145 text-neutral-700">
              {{ $t("dataAnalyzer.currentCondition.P18") }}
            </div>
            <div class="flex-1 d-flex flex-column justify-content-center">
              <div class="row gx-1 h-100">
                <div class="col-6">
                  <div id="waterChart" class="z-100"></div>
                </div>
                <div class="col-6">
                  <div
                    class="d-flex flex-column justify-content-center gap-1 h-100"
                  >
                    <div class="d-flex gap-1 align-items-center fs-10">
                      <div
                        style="height: 8px; width: 8px"
                        class="rounded-circle bg-blue-secondary shadow-sm"
                      ></div>
                      <div class="flex-1">
                        {{ $t("dataAnalyzer.currentCondition.P19") }}
                      </div>
                    </div>
                    <div class="d-flex gap-1 align-items-center fs-10">
                      <div
                        style="height: 8px; width: 8px"
                        class="rounded-circle bg-blue-primary shadow-sm"
                      ></div>
                      <div class="flex-1">
                        {{ $t("dataAnalyzer.currentCondition.P20") }}
                      </div>
                    </div>
                    <div class="d-flex gap-1 align-items-center fs-10">
                      <div
                        style="height: 8px; width: 8px"
                        class="rounded-circle bg-blue-darker shadow-sm"
                      ></div>
                      <div class="flex-1">
                        {{ $t("dataAnalyzer.currentCondition.P21") }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- </ApiHandler> -->
  </section>
</template>
