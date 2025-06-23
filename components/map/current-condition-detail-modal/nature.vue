<script lang="ts">
import {
  natureProvider,
  type TNatureProvider,
} from "~/components/map/provider";

export default defineNuxtComponent({
  props: {
    // handling reusable component for project management detail
    isModal: { type: Boolean, default: true, required: false },
  },
  setup() {
    const { t } = useI18n();
    const injectedNature = inject<TNatureProvider>(natureProvider);

    const TIGER_CONSERVATION_CATEGORY = [
      { key: "scl_restoration", text: "Restoration" },
      { key: "scl_restoration_fragment", text: "Restoration Fragment" },
      { key: "scl_species", text: "Species" },
      { key: "scl_species_fragment", text: "Species Fragment" },
      { key: "scl_survey", text: "Survey" },
      { key: "scl_survey_fragment", text: "Survey Fragment" },
    ];

    return {
      injectedNature,
      TIGER_CONSERVATION_CATEGORY,
      t,
    };
  },
  computed: {
    nature12() {
      return this.injectedNature?.get()?.kba.area_ha === "0" &&
        this.injectedNature?.get()?.kba.kba_name === ""
        ? this.t("dataAnalyzer.currentConditionDetail.N12")
        : this.t("dataAnalyzer.currentConditionDetail.N3", {
            X1: this.injectedNature?.get()?.kba.kba_name,
            X2: this.injectedNature?.get()?.kba.area_ha,
          });
    },
    nature14() {
      return this.injectedNature?.get()?.tcl?.items?.length &&
        this.injectedNature?.get()?.tcl?.text !== ""
        ? this.t("dataAnalyzer.currentConditionDetail.N14", {
            X1: this.injectedNature?.get()?.tcl.text,
          })
        : this.t("dataAnalyzer.currentConditionDetail.N16");
    },
  },
});
</script>

<template>
  <!-- SECTION 1 -->
  <div
    id="currentConditionDetailNature"
    class="text-green-darker"
    :class="isModal ? 'bg-section pt-5' : ''"
  >
    <div :class="isModal ? 'mb-5' : 'd-none'">
      <h5 class="fw-bold text-neutral-900 text-center">
        {{ $t("dataAnalyzer.currentCondition.N1") }}
      </h5>
      <hr class="border-2 mx-auto max-w-4xs w-100 opacity-100" />
    </div>
    <section :class="isModal ? 'px-4' : ''" class="mb-5">
      <div class="row g-3">
        <div class="col-md-6">
          <h6 class="mb-3">
            {{ $t("dataAnalyzer.currentConditionDetail.N1") }}
            <Popper placement="bottom">
              <Icon name="ph:info" style="margin-bottom: 2px" class="pointer" />
              <template #content>
                <div
                  class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-md"
                >
                  {{ $t("information.N1") }}
                </div>
              </template>
            </Popper>
          </h6>
          <h4 class="text-green-darker">{{ nature12 }}</h4>
        </div>
        <div class="col-md-6">
          <h6 class="mb-2">
            {{ $t("dataAnalyzer.currentConditionDetail.N4") }}
            <Popper placement="bottom">
              <Icon name="ph:info" style="margin-bottom: 2px" class="pointer" />
              <template #content>
                <div
                  class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-md"
                >
                  {{ $t("information.N2") }}
                </div>
              </template>
            </Popper>
          </h6>
          <div class="d-flex gap-3 align-items-center">
            <NbsIconConditionDetailFliiBar
              filled
              style="height: auto; width: 100px"
            />
            <div class="flex-1">
              <div class="rounded-3 p-3 shadow-sm my-1">
                <p class="fs-8 fw-bold mb-1">
                  {{ $t("dataAnalyzer.currentConditionDetail.N5") }}
                </p>
                <div class="d-flex gap-2 align-items-center">
                  <b class="fs-1">{{ injectedNature?.get()?.flii.index }}*</b>
                  <p class="fw-semibold">
                    {{ injectedNature?.get()?.flii.integrity }}
                  </p>
                </div>
                <p class="fw-light fs-9">
                  {{ `*[${injectedNature?.get()?.flii.meaning}]` }}
                  <!-- {{ $t("dataAnalyzer.currentConditionDetail.N6") }} -->
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 2 -->
    <section class="mb-5" :class="isModal ? 'px-4' : ''">
      <h6 class="mb-1 text-center">
        {{ $t("dataAnalyzer.currentCondition.N9") }}
        <Popper placement="bottom">
          <Icon name="ph:info" style="margin-bottom: 2px" class="pointer" />
          <template #content>
            <div
              class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-md"
            >
              {{ $t("information.N3") }}
            </div>
          </template>
        </Popper>
      </h6>
      <p class="fs-8 mb-3 text-center">
        {{ $t("dataAnalyzer.currentConditionDetail.N7") }}
      </p>
      <div class="row g-3">
        <div class="col-md-4 col-6">
          <div
            class="border border-neutral-400 rounded-3 p-3 bg-item shadow-sm"
          >
            <p class="fs-6">
              <NbsIconConditionDetailFrog filled class="fs-6 me-1" />
              {{ $t("dataAnalyzer.currentCondition.N10") }}
            </p>
            <h1 class="text-center fs-0">
              {{ injectedNature?.get()?.wildlife.amphibi }}
            </h1>
            <p class="fs-8 text-center">
              {{ $t("dataAnalyzer.currentCondition.N16") }}
            </p>
          </div>
        </div>
        <div class="col-md-4 col-6">
          <div
            class="border border-neutral-400 rounded-3 p-3 bg-item shadow-sm h-100"
          >
            <p class="fs-6">
              <NbsIconConditionDetailDove filled class="fs-6 me-1" />
              {{ $t("dataAnalyzer.currentCondition.N11") }}
            </p>
            <h1 class="text-center fs-0">
              {{ injectedNature?.get()?.wildlife.bird }}
            </h1>
            <p class="fs-8 text-center">
              {{ $t("dataAnalyzer.currentCondition.N16") }}
            </p>
          </div>
        </div>
        <div class="col-md-4 col-6">
          <div
            class="border border-neutral-400 rounded-3 p-3 bg-item shadow-sm h-100"
          >
            <p class="fs-6">
              <NbsIconConditionDetailTiger filled class="fs-4" />
              {{ $t("dataAnalyzer.currentCondition.N12") }}
            </p>
            <h1 class="text-center fs-0">
              {{ injectedNature?.get()?.wildlife.mammal }}
            </h1>
            <p class="fs-8 text-center">
              {{ $t("dataAnalyzer.currentCondition.N16") }}
            </p>
          </div>
        </div>
        <div class="col-md-4 col-6">
          <div
            class="border border-neutral-400 rounded-3 p-3 bg-item shadow-sm h-100"
          >
            <p class="fs-6">
              <NbsIconConditionDetailSnake filled class="fs-3" />
              {{ $t("dataAnalyzer.currentCondition.N13") }}
            </p>
            <h1 class="text-center fs-0">
              {{ injectedNature?.get()?.wildlife.reptile }}
            </h1>
            <p class="fs-8 text-center">
              {{ $t("dataAnalyzer.currentCondition.N16") }}
            </p>
          </div>
        </div>
        <!-- <div class="col-md-4 col-6">
          <div
            class="border border-neutral-400 rounded-3 p-3 bg-item shadow-sm h-100"
          >
            <p class="fs-6">
              <NbsIconConditionDetailFishes filled class="fs-6 me-1" />
              {{ $t("dataAnalyzer.currentCondition.N14") }}
            </p>
            <h1 class="text-center fs-0">
              {{ injectedNature?.get()?.wildlife.marine_fish }}
            </h1>
            <p class="fs-8 text-center">
              {{ $t("dataAnalyzer.currentCondition.N16") }}
            </p>
          </div>
        </div> -->
        <div class="col-md-4 col-6">
          <div class="bg-green-darker rounded-3 p-3 text-white h-100 shadow-sm">
            <p class="fs-8 mb-4 mt-2">
              {{ $t("dataAnalyzer.currentConditionDetail.N8") }}
            </p>
            <h3 class="mb-1">
              {{ injectedNature?.get()?.wildlife.sum_all }}
              {{ $t("dataAnalyzer.currentCondition.N16") }}
            </h3>
            <p class="fs-8">
              {{ $t("dataAnalyzer.currentConditionDetail.N9") }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 3 -->
    <section :class="isModal ? 'px-4' : ''">
      <div class="row g-3">
        <div class="col-md-8">
          <h6 class="mb-3">
            {{ $t("dataAnalyzer.currentConditionDetail.N10") }}
            <Popper placement="bottom">
              <Icon name="ph:info" style="margin-bottom: 2px" class="pointer" />
              <template #content>
                <div
                  class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-md"
                >
                  {{ $t("information.N4") }}
                </div>
              </template>
            </Popper>
          </h6>
          <h3 class="ps-3 border-start border-4 border-green-darker">
            {{
              $t("dataAnalyzer.currentConditionDetail.N11", {
                X1: injectedNature?.get()?.richness.endangered,
              })
            }}
          </h3>
        </div>
        <div class="col-md-4 all-center">
          <img
            src="~/assets/images/project-management/nature-tree.png"
            alt="tree"
            class="w-100 max-w-3xs mx-auto"
          />
        </div>
      </div>
    </section>
  </div>

  <!-- SECTION 3 -->
  <section :class="isModal ? 'px-4' : ''">
    <div class="row py-6">
      <div class="col-4 pr-1">
        <img
          src="~/assets/images/data-analyzer/tiger-conservation.png"
          alt="tiger-conservation"
          class="w-100"
        />
      </div>
      <div class="col-8 gap-3 d-flex flex-column">
        <h5 class="text-neutral-800">
          {{ $t("dataAnalyzer.currentConditionDetail.N13") }}
          <Popper placement="bottom">
            <Icon name="ph:info" style="margin-bottom: 2px" class="pointer" />
            <template #content>
              <div
                class="bg-white border border-black rounded-3 border-1 p-3 popover-content fs-8 fw-light m-3 shadow-sm max-w-md"
              >
                {{ $t("dataAnalyzer.currentConditionDetail.N17") }}
              </div>
            </template>
          </Popper>
        </h5>
        <p class="text-neutral-800 fs-8 fw-regular">
          {{ nature14 }}
        </p>
        <div class="gap-1 d-flex flex-column">
          <p class="text-neutral-800 fs-8 fw-medium">
            {{ $t("dataAnalyzer.currentConditionDetail.N15") }}
          </p>
          <div class="d-flex flex-row gap-2 fs-10 fw-medium flex-wrap">
            <div
              v-for="category in TIGER_CONSERVATION_CATEGORY"
              :key="'tiger-category-' + category"
              class="py-2 pl-3 rounded-pill d-flex flex-row gap-1"
              :class="
                injectedNature
                  ?.get()
                  ?.tcl?.items?.some((item) => item.tcl_areas === category.key)
                  ? 'bg-green-primary text-white  pr-2'
                  : 'bg-neutral-200 text-neutral-500  pr-3'
              "
            >
              {{ category.text }}
              <Icon
                v-if="
                  injectedNature
                    ?.get()
                    ?.tcl?.items?.some(
                      (item) => item.tcl_areas === category.key,
                    )
                "
                class="text-white"
                name="prime:check-circle"
                size="15px"
              />
            </div>
          </div>
        </div>
      </div>
      <!-- <div class="col-md-8">
          <h6 class="mb-3">
            {{ $t("dataAnalyzer.currentConditionDetail.N10") }}
            <Icon name="ph:info" style="margin-bottom: 2" />
          </h6>
          <h1 class="ps-3 border-start border-4 border-green-darker">
            {{
              $t("dataAnalyzer.currentConditionDetail.N11", {
                X1: injectedNature?.get()?.richness.endangered,
              })
            }}
          </h1>
        </div>
        <div class="col-md-4 all-center">
          <img
            src="~/assets/images/project-management/nature-tree.png"
            alt="tree"
            class="w-100 max-w-3xs mx-auto"
          />
        </div> -->
    </div>
  </section>
</template>

<style lang="scss" scoped>
.bg-section {
  background: url("assets/images/condition-detail/bg-nature.png");
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  height: 1400px;
}

.bg-item {
  background: linear-gradient(
    102.04deg,
    #ffffff 0%,
    rgba(255, 255, 255, 0.14) 116.69%
  );
  backdrop-filter: blur(17.5px);
}
</style>
