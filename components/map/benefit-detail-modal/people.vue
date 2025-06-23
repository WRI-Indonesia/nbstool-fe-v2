<script lang="ts">
import { benefitProvider, TBenefitProvider } from "~/components/map/provider";

export default defineNuxtComponent({
  props: {
    // handling reusable component for project management detail
    isModal: { type: Boolean, default: true, required: false },
  },
  setup() {
    const injectedBenefit = inject<TBenefitProvider>(benefitProvider);
    return {
      injectedBenefit,
    };
  },
  data() {
    return {
      surfaceTemp: false,
      floodRisk: false,
      recOpp: false,
      jobOpp: false,
    };
  },
  computed: {
    benefitData() {
      const annualWaterYield =
        this.injectedBenefit?.get()?.people.ecosystem_services;
      return {
        water: annualWaterYield?.improve_water_yield ?? 0,
        erosion: annualWaterYield?.reduce_erosion ?? 0,
        projectDuration: annualWaterYield?.project_duration ?? 0,
      };
    },
  },
});
</script>

<template>
  <section :class="isModal ? 'bg-neutral-100' : ''">
    <div :class="isModal ? 'bg-people text-white py-7' : 'd-none'">
      <NbsIconBenefitDetailPeople style="height: 70px; width: 70px" filled />
      <h5 class="mt-2">{{ $t("dataAnalyzer.currentCondition.P1") }}</h5>
      <hr class="w-4xs opacity-75 mb-0 border-white" />
    </div>
    <div :class="isModal ? 'px-md-4 px-3 py-5' : ''">
      <!-- SECTION 1 -->
      <section class="bg-orange-primary p-3 rounded-3 mb-5">
        <div
          class="p-3 text-center bg-ecosystem-services rounded-3 text-orange-darker"
        >
          <h5 class="mb-3">
            {{ $t("dataAnalyzer.benefit.P1") }}&nbsp;
            <Popper placement="bottom">
              <Icon name="ph:info" style="margin-bottom: 2px" class="pointer" />
              <template #content>
                <div
                  class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-md"
                >
                  {{ $t("dataAnalyzer.benefitDetail.P6") }}
                </div>
              </template>
            </Popper>
          </h5>
          <div class="d-flex">
            <div class="flex-1 all-center fs-6 flex-column">
              <p class="fs-7 fw-bold">{{ $t("dataAnalyzer.benefit.P2") }}</p>
              <h1 class="text-orange-primary">{{ benefitData.erosion }}%</h1>
              <p class="fs-7 fw-bold">{{ $t("dataAnalyzer.benefit.P3") }}</p>
            </div>
            <div
              style="width: 1px; height: 150px"
              class="bg-orange-primary"
            ></div>
            <div class="flex-1 all-center flex-column fs-6">
              <p class="fs-7 fw-bold">{{ $t("dataAnalyzer.benefit.P4") }}</p>
              <h1 class="text-orange-primary">{{ benefitData.water }}%</h1>
              <p class="fs-7 fw-bold">{{ $t("dataAnalyzer.benefit.P5") }}</p>
            </div>
          </div>
        </div>
        <!-- <p class="text-white my-3 fs-8">
          In the BAU Scenario, this area will provide several ecosystem services
          including [x] of annual water yield and [x] potential erosion.
        </p>
        <p class="text-white fs-8">
          With the project intervention [Forest restoration] and/or [Avoided
          Deforestation] in this area would improve annual water yield by [X%]
          and avoid erosion by [X%] over the project lifetime of [project
          duration]
        </p> -->
      </section>

      <!-- SECTION 2 -->
      <section>
        <p class="mb-3 text-center fw-semibold fs-5">
          {{ $t("dataAnalyzer.benefit.P6") }}
          <Popper placement="bottom">
            <Icon name="ph:info" style="margin-bottom: 2px" class="pointer" />
            <template #content>
              <div
                class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-md"
              >
                {{ $t("dataAnalyzer.benefitDetail.P7") }}
              </div>
            </template>
          </Popper>
        </p>
        <p
          class="rounded-3 border border-neutral-400 p-3 text-center text-orange-darker mb-4"
        >
          {{ $t("dataAnalyzer.benefitDetail.P1") }}
        </p>
        <div class="row g-3">
          <div class="col-md-6">
            <div
              class="h-100 rounded-3 shadow-sm p-3 d-flex flex-column justify-content-center"
              :class="surfaceTemp ? 'bg-tertiary-300' : 'bg-tertiary-500'"
              style="min-height: 200px"
              @mouseover="surfaceTemp = true"
              @mouseleave="surfaceTemp = false"
            >
              <div v-if="!surfaceTemp">
                <div class="fs-7 text-orange-lighter text-center mb-3">
                  {{ $t("dataAnalyzer.benefit.P7") }}
                </div>
                <NbsIconDataAnalyzerSurfaceTemperature
                  filled
                  style="width: 70px; height: 70px"
                  class="mx-auto d-block"
                />
              </div>
              <div v-else class="fade-transition">
                <p class="fw-bold text-tertiary-800 text-center mb-3">
                  {{ $t("dataAnalyzer.benefit.P7") }}
                </p>
                <p class="fs-8">
                  {{ $t("dataAnalyzer.benefitDetail.P2") }}
                </p>
                <a
                  href="https://www.pnas.org/doi/full/10.1073/pnas.2309123120"
                  target="_blank"
                  class="fs-8"
                >
                  Butt et al. (2023),
                </a>
                <br />
                <a
                  href="https://www.frontiersin.org/articles/10.3389/ffgc.2022.756115/full"
                  taget="_blank"
                  class="fs-8"
                >
                  Lawrence et al. (2023)
                </a>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div
              class="h-100 rounded-3 shadow-sm p-3 d-flex flex-column justify-content-center"
              :class="floodRisk ? 'bg-tertiary-300' : 'bg-tertiary-500'"
              style="min-height: 200px"
              @mouseover="floodRisk = true"
              @mouseleave="floodRisk = false"
            >
              <div v-if="!floodRisk">
                <div class="fs-7 text-orange-lighter text-center mb-3">
                  {{ $t("dataAnalyzer.benefit.P8") }}
                </div>
                <NbsIconDataAnalyzerRecOpp
                  filled
                  style="width: 70px; height: 70px"
                  class="mx-auto d-block"
                />
              </div>
              <div v-else class="fade-transition">
                <p class="fw-bold text-tertiary-800 text-center mb-3">
                  {{ $t("dataAnalyzer.benefit.P8") }}
                </p>
                <p class="fs-8">
                  {{ $t("dataAnalyzer.benefitDetail.P3") }}
                </p>
                <a
                  href="https://onlinelibrary.wiley.com/doi/full/10.1111/j.1365-2486.2007.01446.x"
                  target="_blank"
                  class="fs-8"
                >
                  Bradshaw et al. (2007)
                </a>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div
              class="h-100 rounded-3 shadow-sm p-3 d-flex flex-column justify-content-center"
              :class="recOpp ? 'bg-tertiary-300' : 'bg-tertiary-500'"
              style="min-height: 200px"
              @mouseover="recOpp = true"
              @mouseleave="recOpp = false"
            >
              <div v-if="!recOpp">
                <div class="fs-7 text-orange-lighter text-center mb-3">
                  {{ $t("dataAnalyzer.benefit.P9") }}
                </div>
                <NbsIconDataAnalyzerRecOpp
                  filled
                  style="width: 70px; height: 70px"
                  class="mx-auto d-block"
                />
              </div>
              <div v-else class="fade-transition">
                <p class="fw-bold text-tertiary-800 text-center mb-3">
                  {{ $t("dataAnalyzer.benefit.P9") }}
                </p>
                <p class="fs-8">{{ $t("dataAnalyzer.benefitDetail.P4") }}</p>
                <a
                  href="https://www.pnas.org/doi/full/10.1073/pnas.2309123120"
                  target="_blank"
                  class="fs-8"
                >
                  Butt et al. (2023),
                </a>
                <br />
                <a
                  href="https://www.frontiersin.org/articles/10.3389/ffgc.2022.756115/full"
                  taget="_blank"
                  class="fs-8"
                >
                  Lawrence et al. (2023)
                </a>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div
              class="h-100 rounded-3 shadow-sm p-3 d-flex flex-column justify-content-center"
              :class="jobOpp ? 'bg-tertiary-300' : 'bg-tertiary-500'"
              style="min-height: 200px"
              @mouseover="jobOpp = true"
              @mouseleave="jobOpp = false"
            >
              <div v-if="!jobOpp">
                <div class="fs-7 text-orange-lighter text-center mb-3">
                  {{ $t("dataAnalyzer.benefit.P10") }}
                </div>
                <NbsIconDataAnalyzerJobOpp
                  filled
                  style="width: 70px; height: 70px"
                  class="mx-auto d-block"
                />
              </div>
              <div v-else class="fade-transition">
                <p class="fw-bold text-tertiary-800 text-center mb-3">
                  {{ $t("dataAnalyzer.benefit.P10") }}
                </p>
                <p class="fs-8">
                  {{ $t("dataAnalyzer.benefitDetail.P5") }}
                </p>
                <a
                  href="https://www.pnas.org/doi/full/10.1073/pnas.2309123120"
                  target="_blank"
                  class="fs-8"
                >
                  Butt et al. (2023),
                </a>
                <br />
                <a
                  href="https://www.frontiersin.org/articles/10.3389/ffgc.2022.756115/full"
                  taget="_blank"
                  class="fs-8"
                >
                  Lawrence et al. (2023)
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.bg-people {
  background-image: url("assets/images/benefit-detail/bg-people.png");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.bg-ecosystem-services {
  border: 1.18px solid #f9cc9c;
  background: linear-gradient(
      219deg,
      rgba(255, 228, 197, 0.89) -16.67%,
      rgba(255, 255, 255, 0) 79.24%
    ),
    rgba(255, 255, 255, 0.9);
}
</style>
